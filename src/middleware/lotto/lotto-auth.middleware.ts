import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';

const paths: TPath[] = [
  { path: '/lotto-service/bet/get-bet-prices', isRequireAuth: false },
  { path: '/lotto-service/bet/new-north-bet', isRequireAuth: true },
  { path: '/lotto-service/bet/new-middle-bet', isRequireAuth: true },
  { path: '/lotto-service/bet/new-south-bet', isRequireAuth: true },
  { path: '/lotto-service/bet/bets-by-area', isRequireAuth: true },
  { path: '/lotto-service/session', isRequireAuth: false },
  { path: '/lotto-service/session/latest', isRequireAuth: true },
  {
    path: '/lotto-service/session/broadcasters-by-day',
    isRequireAuth: false,
  },
  { path: '/lotto-service/health', isRequireAuth: false },
  { path: '/lotto-service/health/is-healthy', isRequireAuth: false },
];

export class LottoAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
