import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';

const paths: TPath[] = [
  { path: '/credit-service/fiat-pocket/get-fiat-pocket', isRequireAuth: true },
  { path: '/credit-service/fiat-pocket/get-fiat-pockets', isRequireAuth: true },
  { path: '/credit-service/transaction', isRequireAuth: true },
  { path: '/credit-service/transaction/convert-currency', isRequireAuth: true },

  { path: '/credit-service/fiat-exchange-rate/', isRequireAuth: false },

  { path: `/credit-service/health`, isRequireAuth: false },
  {
    path: `/credit-service/health/is-healthy`,
    isRequireAuth: false,
  },
];

export class CreditAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
