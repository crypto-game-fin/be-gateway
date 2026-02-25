import { Inject, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { getErrorMessage } from 'src/common/utils';

@Injectable()
export class GoogleOauthStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    @Inject(ConfigService) private readonly configService: ConfigService,
  ) {
    super({
      clientID: configService.get<string>('google.oauth_google_id'),
      clientSecret: configService.get<string>('google.oauth_google_secret'),
      callbackURL: configService.get<string>('google.callbackURL'),
      scope: ['email', 'profile', 'openid'],
    });
  }

  validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ) {
    try {
      const { name, emails, photos, id } = profile;
      const user = {
        uid: id,
        email: emails[0].value,
        firstName: name.givenName,
        lastName: name.familyName,
        picture: photos[0].value,
        accessToken,
      };
      done(null, user);
    } catch (error) {
      console.log('GoogleOauthStrategy error', getErrorMessage(error));
    }
  }
}
