import { SetMetadata } from '@nestjs/common';
import { Role } from '../../modules/users/role.enum'; // Make sure this points to your Role enum

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
