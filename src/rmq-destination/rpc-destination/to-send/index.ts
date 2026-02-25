import { TRPCDestination } from 'src/global/rmq/types';

export const gatewayGetUserByJwtToken: TRPCDestination =
  'gateway_user.users.user.get-user-info-by-jwt-token';

export const gatewaySendGoogleProfile: TRPCDestination =
  'gateway_user.users.user.sign-in-google';
