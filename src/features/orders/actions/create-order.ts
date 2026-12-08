'use server';

import { randomUUID } from 'node:crypto';

import { readField } from '@/features/auth/account-form';
import { getAccount } from '@/features/auth/current-account';
import { createServiceClient } from '@/lib/supabase/service-client';

import { getClientHash } from '../client-hash';
import {
  checkOrder,
  type OrderRequest,
  type OrderState,
  readOrder,
  toOrderError,
} from '../order-request';

async function saveOrder(order: OrderRequest, customerId: string | null) {
  const payload = {
    // Empty only when the form was sent before its script had loaded.
    idempotency_key: order.idempotencyKey || randomUUID(),
    departure_id: order.departureId,
    persons: order.persons,
    contact_name: order.contactName,
    phone: order.phone || null,
    email: order.email || null,
    customer_id: customerId,
    client_hash: await getClientHash(),
  };

  return createServiceClient().rpc('create_order', { payload });
}

export async function createOrder(
  _state: OrderState,
  form: FormData,
): Promise<OrderState> {
  const account = await getAccount();
  const success = { errors: [], sent: { isSignedIn: Boolean(account) } };
  // People never see this field. Bots get the usual answer; nothing is saved.
  if (readField(form, 'homepage')) return success;

  const order = readOrder(form);
  const errors = checkOrder(order);
  if (errors.length > 0) return { errors };

  const { error } = await saveOrder(order, account?.user.id ?? null);
  if (!error) return success;

  const reason = toOrderError(error.code);
  if (reason === 'failed') console.error('create_order:', error.message);

  return { errors: [reason] };
}
