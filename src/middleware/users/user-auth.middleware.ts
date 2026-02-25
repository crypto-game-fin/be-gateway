import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';

const paths: TPath[] = [
  { path: '/user-service/user/sign-in-email-request', isRequireAuth: false },
  { path: '/user-service/user/verify-sign-in-email', isRequireAuth: false },
  { path: '/user-service/user/verify-sign-in-google', isRequireAuth: false },
  { path: '/user-service/user/sign-in-metamask', isRequireAuth: false },
  { path: '/user-service/user/refresh-token', isRequireAuth: false },
  { path: '/user-service/user', isRequireAuth: true },
  { path: '/user-service/user/get-user-by-id', isRequireAuth: true },
  { path: '/user-service/user/get-user-by-email', isRequireAuth: true },
  {
    path: '/user-service/user/get-user-by-metamask-address',
    isRequireAuth: true,
  },
  { path: '/user-service/user/get-all-users', isRequireAuth: true },
  { path: '/user-service/user/sign-out', isRequireAuth: true },
  { path: '/user-service/user/update-active-status', isRequireAuth: true },
  { path: '/user-service/user-profile/update', isRequireAuth: true },

  { path: '/user-service/health', isRequireAuth: false },
  { path: '/user-service/health/is-healthy', isRequireAuth: false },
];

export class UserAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
