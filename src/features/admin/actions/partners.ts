'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { createServiceClient } from '@/lib/supabase/service-client';

import { type AdminText } from '../admin-text';
import { getAdminText } from '../admin-text.server';
import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';
import { parsePartner, parseWorkerEmail } from '../form/parse-partner';
import type { FormState } from './save';

// A new partner (no id) or a change of an existing one. The database lets
// only an admin write the table, and the audit log keeps the old values.
export async function savePartner(
  partnerId: string | null,
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const adminText = await getAdminText();
  const { supabase, role } = await requireStaff();
  if (role !== 'admin') return { errors: [adminText.errors.forbidden] };

  const parsed = parsePartner(form, adminText);
  if (!parsed.ok) return { errors: parsed.errors };

  const query = supabase.from('partners');
  const { data, error } = partnerId
    ? await query.update(parsed.payload).eq('id', partnerId).select('id')
    : await query.insert(parsed.payload).select('id');
  if (error) return { errors: [await describeDbError(error)] };

  revalidatePath('/admin/partners');
  if (!partnerId) redirect(`/admin/partners/${data[0].id}`);

  return { errors: [] };
}

function listWorkerErrors(adminText: AdminText): Record<string, string> {
  return {
    YM005: adminText.partners.workers.notAllowed,
    YM007: adminText.partners.workers.notFound,
  };
}

// The function finds the account by its e-mail, gives it the partner role and
// checks the admin again. The account must exist: the worker registers first.
export async function addPartnerWorker(
  partnerId: string,
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const adminText = await getAdminText();
  const { user, role } = await requireStaff();
  if (role !== 'admin') return { errors: [adminText.errors.forbidden] };

  const email = parseWorkerEmail(form);
  if (!email) return { errors: [adminText.partners.workers.emailRequired] };

  const { error } = await createServiceClient().rpc('add_partner_member', {
    target_partner: partnerId,
    member_email: email,
    actor: user.id,
  });
  if (error) {
    const known = listWorkerErrors(adminText)[error.code];

    return { errors: [known ?? (await describeDbError(error))] };
  }

  revalidatePath(`/admin/partners/${partnerId}`);

  return { errors: [] };
}

// Returns the error, or an empty text when the worker was removed.
export async function removePartnerWorker(
  partnerId: string,
  workerId: string,
): Promise<string> {
  const adminText = await getAdminText();
  const { user, role } = await requireStaff();
  if (role !== 'admin') return adminText.errors.forbidden;

  const { error } = await createServiceClient().rpc('remove_partner_member', {
    target_user: workerId,
    actor: user.id,
  });
  if (error) {
    return listWorkerErrors(adminText)[error.code] ?? describeDbError(error);
  }

  revalidatePath(`/admin/partners/${partnerId}`);

  return '';
}
