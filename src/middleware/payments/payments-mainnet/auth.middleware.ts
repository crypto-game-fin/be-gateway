import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';
import { paymentMainnetService } from 'src/common/constants';

const paths: TPath[] = [
  {
    path: `/${paymentMainnetService}/payment`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/payment/update-prefer-fiat-type`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/payment/get-payment-info`,
    isRequireAuth: true,
  },

  { path: `/${paymentMainnetService}/deposit`, isRequireAuth: true },
  {
    path: `/${paymentMainnetService}/deposit/insert-deposit-man`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/deposit/scanning-missing-deposit`,
    isRequireAuth: true,
  },

  { path: `/${paymentMainnetService}/fund-wallet/insert`, isRequireAuth: true },
  { path: `/${paymentMainnetService}/fund-wallet/delete`, isRequireAuth: true },
  {
    path: `/${paymentMainnetService}/fund-wallet/get-all`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/fund-wallet/get-by-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/fund-wallet/is-sufficient`,
    isRequireAuth: true,
  },

  { path: `/${paymentMainnetService}/withdraw`, isRequireAuth: true },
  {
    path: `/${paymentMainnetService}/withdraw/user-withdraw`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/withdraw/estimate-fee`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/withdraw/get-unsettled-by-user-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/withdraw/settle-by-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/withdraw/revert-by-id`,
    isRequireAuth: true,
  },

  {
    path: `/${paymentMainnetService}/gather`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/gather/insert`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/blockchain/insert-rpc-api-key`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/blockchain/delete-rpc-api-key`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/blockchain/get-rpc-api-key`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentMainnetService}/blockchain/is-live`,
    isRequireAuth: false,
  },

  { path: `/${paymentMainnetService}/health`, isRequireAuth: false },
  { path: `/${paymentMainnetService}/health/is-healthy`, isRequireAuth: false },
];

export class PaymentsMainnetAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
