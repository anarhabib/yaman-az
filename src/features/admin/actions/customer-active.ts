'use server';

import { revalidatePath } from 'next/cache';

import { createServiceClient } from '@/lib/supabase/service-client';

import { getAdminText } from '../admin-text.server';
import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';

// Returns an empty text on success. The database checks the admin again.
export async function setCustomerActive(userId: string, active: boolean) {
  const adminText = await getAdminText();
  const staff = await requireStaff();
  if (staff.role !== 'admin') return adminText.errors.forbidden;

  const { error } = await createServiceClient().rpc('set_customer_active', {
    target: userId,
    actor: staff.user.id,
    active,
  });
  if (error) return describeDbError(error);

  revalidatePath('/admin/customers');

  return '';
}
