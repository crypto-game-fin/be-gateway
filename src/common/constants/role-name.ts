import { SetMetadata } from '@nestjs/common';

export enum EUserRole {
  user = 'user',
  admin = 'admin',
  super_admin = 'super_admin',
}

export const ROLES_KEY = 'roles';
export const Roles = (...roles: EUserRole[]) => SetMetadata(ROLES_KEY, roles);
