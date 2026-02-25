import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { GoogleOauthGuard } from './common/guards/google_auth.guard';
import { RmqRpcService } from './global/rmq/rmq-rpc.service';
import { UserGoogleDTO } from './common/dtos';
import { TJwtToken } from './common/constants';
import { gatewaySendGoogleProfile } from './rmq-destination/rpc-destination';
import { ConsumeMessage } from 'amqplib';
import { bufferToData } from './common/utils';
import { ConfigService } from '@nestjs/config';
import { ApiOperation } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(
    @Inject(RmqRpcService) private rmqRpcService: RmqRpcService,
    @Inject(ConfigService) private configService: ConfigService,
  ) {}

  @Get()
  getHomepage(@Res() res: Response) {
    res.send('Hello to us!');
  }

  @Get('auth/google/sign-in')
  @UseGuards(GoogleOauthGuard)
  @ApiOperation({ summary: 'Sign-in with google' })
  async googleAuth() {}

  @HttpCode(HttpStatus.OK)
  @Get('auth/google/callback')
  @UseGuards(GoogleOauthGuard)
  @ApiOperation({
    summary: `Sign-in with google success will redirect to fe domain http://front-end-host/verify-google?token=xxxxxx 
              destruct token to get jwt token and send post request to /verify-sign-in-google/ with body {token: jwtToken}`,
  })
  async googleAuthRedirect(@Req() req: Request, @Res() res: Response) {
    const message = req.user as UserGoogleDTO;
    const signInByGoogleDataEncoded: TJwtToken =
      await this.rmqRpcService.sendMessage(
        message,
        gatewaySendGoogleProfile,
        async (msg: ConsumeMessage) => {
          return bufferToData(msg.content) as TJwtToken;
        },
      );
    if (!signInByGoogleDataEncoded)
      throw new UnauthorizedException(`sign-in google failed`);

    const redirectUrl = `http://${this.configService.get<string>('feDomain')}/verify-google?token=${signInByGoogleDataEncoded}`;

    return res.redirect(redirectUrl);
  }
}
