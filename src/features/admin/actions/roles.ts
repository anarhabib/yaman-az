'use server';

import { revalidatePath } from 'next/cache';

import { getAdminText } from '../admin-text.server';
import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';
import { isAppRole } from '../roles';

// Returns an empty text on success.
export async function changeRole(userId: string, role: string) {
  const adminText = await getAdminText();
  const staff = await requireStaff();
  if (staff.role !== 'admin' || !isAppRole(role)) {
    return adminText.errors.forbidden;
  }

  const { data, error } = await staff.supabase
    .from('user_roles')
    .update({ role })
    .eq('user_id', userId)
    .select('user_id');
  if (error) return describeDbError(error);
  // RLS skips a forbidden row without an error.
  if (data.length === 0) return adminText.errors.forbidden;

  revalidatePath('/admin/customers');

  return '';
}
