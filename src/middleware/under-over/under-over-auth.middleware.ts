import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';

const paths: TPath[] = [
  { path: '/under-over-service/bet', isRequireAuth: true },
  {
    path: '/under-over-service/bet/get-bets-by-session-id',
    isRequireAuth: false,
  },
  { path: '/under-over-service/bet/get-all-bets', isRequireAuth: true },
  { path: '/under-over-service/dice-session', isRequireAuth: false },
  { path: '/under-over-service/dice-session/latest', isRequireAuth: false },
  {
    path: '/under-over-service/dice-session/set-is-less-win',
    isRequireAuth: true,
  },
  {
    path: '/under-over-service/dice-session/set-next-session-winner-side',
    isRequireAuth: true,
  },
  {
    path: '/under-over-service/dice-session/get-session-config',
    isRequireAuth: true,
  },

  { path: '/under-over-service/health', isRequireAuth: false },
  { path: '/under-over-service/health/is-healthy', isRequireAuth: false },
];

export class UnderOverAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
