import { ApiProperty } from '@nestjs/swagger';
import { JwtPayload } from 'jsonwebtoken';

export type TCreditId = string;
export type TPaymentId = string;
export type TUserId = string;
export type TJwtToken = string;

export type TDataStoreInAccessToken = JwtPayload & {
  userId: TUserId;
  paymentId: TPaymentId;
  creditId: TCreditId;
  refreshToken: string;
};

export type TDataStoreInRefreshToken = JwtPayload & {
  userId: TUserId;
  paymentId: TPaymentId;
  creditId: TCreditId;
};

export class TTokenData implements JwtPayload {
  @ApiProperty({})
  refreshToken: string;

  @ApiProperty({})
  accessToken: string;

  @ApiProperty({})
  userId: string;

  @ApiProperty({})
  paymentId: string;

  @ApiProperty({})
  creditId: string;
}
