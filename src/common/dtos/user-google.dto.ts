import {
  IsDefined,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class UserGoogleDTO {
  @IsDefined()
  @IsNotEmpty()
  @IsUUID()
  public readonly uid: string;

  @IsDefined()
  @IsNotEmpty()
  @IsString()
  public readonly email: string;

  @IsDefined()
  @IsNotEmpty()
  @IsString()
  public readonly firstName: string;

  @IsDefined()
  @IsNotEmpty()
  @IsString()
  public readonly lastName: string;

  @IsOptional()
  @IsString()
  public readonly picture: string;

  @IsDefined()
  @IsNotEmpty()
  @IsString()
  public readonly accessToken: string;
}
