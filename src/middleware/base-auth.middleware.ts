import {
  BadRequestException,
  NestMiddleware,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import { TUserRequest } from '../common/constants';
import { RmqRpcService } from '../global/rmq/rmq-rpc.service';
import { gatewayGetUserByJwtToken } from '../rmq-destination/rpc-destination/to-send';
import { ConsumeMessage } from 'amqplib';
import { bufferToData, getErrorMessage } from '../common/utils';
import { UserEntityDTO } from 'src/common/dtos/user-entity.dto';

export type TPath = { path: string; isRequireAuth: boolean };

export class BaseAuthMiddleware implements NestMiddleware {
  constructor(
    protected configService: ConfigService,
    protected rmqRpcService: RmqRpcService,
    protected paths: TPath[],
  ) {}

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
  private isPathValid(path: string) {
    return this.paths.map((path) => path.path).includes(path);
  }
  private isRequireAuth(path: string) {
    const pathRequireAuth = this.paths.filter((path) => {
      return path.isRequireAuth;
    });
    return pathRequireAuth.map((path) => path.path).includes(path);
  }
  private async getUserFromUserService(
    tokenJwt: string,
  ): Promise<UserEntityDTO> {
    return await this.rmqRpcService.sendMessage(
      { tokenJwt },
      gatewayGetUserByJwtToken,
      async (msg: ConsumeMessage) => {
        return bufferToData(msg.content) as UserEntityDTO;
      },
    );
  }
  async use(req: Request, res: Response, next: () => void) {
    if (!this.isPathValid(req.path))
      throw new NotFoundException('Path does not exist');

    if (!this.isRequireAuth(req.path)) return next();

    try {
      const token = this.extractTokenFromHeader(req);
      if (!token) throw new UnauthorizedException();

      const user: UserEntityDTO = await this.getUserFromUserService(token);
      if (!user || !user.id || !user.payment_id || !user.credit_id)
        throw new BadRequestException('user does not exist or jwt expire');
      req.user = {
        userId: user.id,
        paymentId: user.payment_id,
        creditId: user.credit_id,
      } as TUserRequest;
      return next();
    } catch (error) {
      throw new UnauthorizedException(getErrorMessage(error));
    }
  }
}
