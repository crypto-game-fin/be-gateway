import { ConfigService } from '@nestjs/config';
import { BaseAuthMiddleware, TPath } from '../../base-auth.middleware';
import { RmqRpcService } from 'src/global/rmq/rmq-rpc.service';
import { Inject } from '@nestjs/common';
import { paymentTestnetService } from 'src/common/constants';

const paths: TPath[] = [
  {
    path: `/${paymentTestnetService}/payment`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/payment/update-prefer-fiat-type`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/payment/get-payment-info`,
    isRequireAuth: true,
  },
  { path: `/${paymentTestnetService}/deposit`, isRequireAuth: true },
  {
    path: `/${paymentTestnetService}/deposit/insert-deposit-man`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/deposit/scanning-missing-deposit`,
    isRequireAuth: true,
  },

  { path: `/${paymentTestnetService}/fund-wallet/insert`, isRequireAuth: true },
  { path: `/${paymentTestnetService}/fund-wallet/delete`, isRequireAuth: true },
  {
    path: `/${paymentTestnetService}/fund-wallet/get-all`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/fund-wallet/get-by-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/fund-wallet/is-sufficient`,
    isRequireAuth: true,
  },
  { path: `/${paymentTestnetService}/withdraw`, isRequireAuth: true },
  {
    path: `/${paymentTestnetService}/withdraw/user-withdraw`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/withdraw/estimate-fee`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/withdraw/get-unsettled-by-user-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/withdraw/settle-by-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/withdraw/revert-by-id`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/gather`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/gather/insert`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/blockchain/insert-rpc-api-key`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/blockchain/delete-rpc-api-key`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/blockchain/get-rpc-api-key`,
    isRequireAuth: true,
  },
  {
    path: `/${paymentTestnetService}/blockchain/is-live`,
    isRequireAuth: false,
  },

  { path: `/${paymentTestnetService}/health`, isRequireAuth: false },
  { path: `/${paymentTestnetService}/health/is-healthy`, isRequireAuth: false },
];

export class PaymentsTestnetAuthMiddleware extends BaseAuthMiddleware {
  constructor(
    @Inject(ConfigService) protected configService: ConfigService,
    @Inject(RmqRpcService) protected rmqRpcService: RmqRpcService,
  ) {
    super(configService, rmqRpcService, paths);
  }
}
