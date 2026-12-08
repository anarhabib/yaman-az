import { Constants, type Database } from '@/types/database';

export type AppRole = Database['public']['Enums']['app_role'];

export const appRoles = Constants.public.Enums.app_role;

export function isAppRole(value: string): value is AppRole {
  return (appRoles as readonly string[]).includes(value);
}
