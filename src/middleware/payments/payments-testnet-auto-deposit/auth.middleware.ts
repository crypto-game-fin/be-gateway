import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';
import { paymentTestnetAutoDepositService } from 'src/common/constants';

const paths: TPath[] = [
  {
    path: `/${paymentTestnetAutoDepositService}/blockchain/is-live`,
    isRequireAuth: false,
  },
  { path: `/${paymentTestnetAutoDepositService}/health`, isRequireAuth: false },
  {
    path: `/${paymentTestnetAutoDepositService}/health/is-healthy`,
    isRequireAuth: false,
  },
];

export class PaymentsTestnetAutoDepositAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
