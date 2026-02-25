import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';

const paths: TPath[] = [
  { path: '/even-odd-service/bet', isRequireAuth: true },
  { path: '/even-odd-service/bet/temp-bets', isRequireAuth: true },
  { path: '/even-odd-service/bet/config', isRequireAuth: false },

  { path: '/even-odd-service/session', isRequireAuth: true },
  { path: '/even-odd-service/session/latest', isRequireAuth: true },
  {
    path: '/even-odd-service/session/set-next-winner-option',
    isRequireAuth: true,
  },
  {
    path: '/even-odd-service/session/set-remove-worst-results',
    isRequireAuth: true,
  },
  { path: '/even-odd-service/session/get-session-config', isRequireAuth: true },

  { path: '/even-odd-service/health', isRequireAuth: false },
  { path: '/even-odd-service/health/is-healthy', isRequireAuth: false },
];

export class EvenOddAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
