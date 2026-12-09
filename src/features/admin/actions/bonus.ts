'use server';

import { revalidatePath } from 'next/cache';

import { createServiceClient } from '@/lib/supabase/service-client';

import { getAdminText } from '../admin-text.server';
import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';
import {
  parseAdjustment,
  parseOrderBonus,
  parseRule,
} from '../form/parse-bonus';
import type { FormState } from './save';

export type AdjustState = FormState & { isSaved?: boolean };

// A new row in the rule history. The database lets only an admin add one.
export async function addBonusRule(
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const adminText = await getAdminText();
  const { supabase, role } = await requireStaff();
  if (role !== 'admin') return { errors: [adminText.errors.forbidden] };

  const parsed = parseRule(form, adminText);
  if (!parsed.ok) return { errors: parsed.errors };

  const { error } = await supabase.from('bonus_rules').insert(parsed.payload);
  if (error) return { errors: [await describeDbError(error)] };

  revalidatePath('/admin/bonus');

  return { errors: [] };
}

// The function checks the admin again, and ignores a request key it has seen.
export async function adjustBonus(
  customerId: string,
  _state: AdjustState,
  form: FormData,
): Promise<AdjustState> {
  const adminText = await getAdminText();
  const staff = await requireStaff();
  if (staff.role !== 'admin') return { errors: [adminText.errors.forbidden] };

  const parsed = parseAdjustment(form, adminText);
  if (!parsed.ok) return { errors: parsed.errors };

  const { error } = await createServiceClient().rpc('adjust_bonus', {
    target_user: customerId,
    actor: staff.user.id,
    amount: parsed.payload.amount,
    reason: parsed.payload.reason,
    request_key: parsed.payload.requestKey,
  });
  if (error) return { errors: [await describeDbError(error)] };

  revalidatePath(`/admin/customers/${customerId}`);

  return { errors: [], isSaved: true };
}

// Staff spend a customer's bonus on the customer's order. The function checks
// the role and the limits again, and the order's owner stays the customer.
export async function applyOrderBonus(
  orderId: string,
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const adminText = await getAdminText();
  const { user } = await requireStaff();
  const amount = parseOrderBonus(form);
  if (amount === null) return { errors: [adminText.orders.bonus.invalid] };

  const { error } = await createServiceClient().rpc('apply_order_bonus', {
    target: orderId,
    actor: user.id,
    amount,
  });
  if (error) return { errors: [await describeDbError(error)] };

  revalidatePath(`/admin/orders/${orderId}`);

  return { errors: [] };
}
