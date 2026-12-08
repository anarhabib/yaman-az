'use server';

import { revalidatePath } from 'next/cache';

import { createServiceClient } from '@/lib/supabase/service-client';

import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';
import { readText } from '../form/read-form';
import type { FormState } from './save';

type StatusFunction = 'confirm_order' | 'complete_order' | 'cancel_order';

// Returns an empty text on success. The database checks the staff member again.
async function runStatusFunction(
  name: StatusFunction,
  orderId: string,
  rate?: number,
) {
  const { user } = await requireStaff();
  const { error } = await createServiceClient().rpc(name, {
    target: orderId,
    actor: user.id,
    ...(rate !== undefined && { rate }),
  });
  if (error) return describeDbError(error);

  revalidatePath(`/admin/orders/${orderId}`);

  return '';
}

function toState(error: string): FormState {
  return { errors: error ? [error] : [] };
}

export async function confirmOrder(
  orderId: string,
  _state: FormState,
  form: FormData,
) {
  // AZN orders have no rate field.
  const rate = Number(readText(form, 'rate')) || undefined;

  return toState(await runStatusFunction('confirm_order', orderId, rate));
}

export async function completeOrder(orderId: string) {
  return toState(await runStatusFunction('complete_order', orderId));
}

export async function cancelOrder(orderId: string) {
  return runStatusFunction('cancel_order', orderId);
}
