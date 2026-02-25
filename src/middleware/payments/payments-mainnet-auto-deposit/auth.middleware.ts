import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';
import { paymentMainnetAutoDepositService } from 'src/common/constants';

const paths: TPath[] = [
  {
    path: `/${paymentMainnetAutoDepositService}/blockchain/is-live`,
    isRequireAuth: false,
  },
  { path: `/${paymentMainnetAutoDepositService}/health`, isRequireAuth: false },
  {
    path: `/${paymentMainnetAutoDepositService}/health/is-healthy`,
    isRequireAuth: false,
  },
];

export class PaymentsMainnetAutoDepositAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
