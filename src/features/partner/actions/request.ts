'use server';

import { revalidatePath } from 'next/cache';

import { formatBonus } from '@/features/bonus/format-bonus';
import { parseAmount } from '@/features/bonus/spend-limit';
import { getPanelLocale } from '@/features/panel/panel-locale.server';
import { createServiceClient } from '@/lib/supabase/service-client';

import { requirePartner } from '../auth';
import {
  codePattern,
  type LookupError,
  type OutcomeKey,
  outcomeKeys,
  type RequestError,
  tokenPattern,
} from '../request-messages';

export type LookupResult =
  { customerName: string; availableText: string } | { error: LookupError };

const lookupErrors: Record<string, LookupError> = {
  YM007: 'notFound',
  YM005: 'ownCode',
};

// A worker looks a customer up by the QR code. The partner sees a short name
// and the bonus the customer can spend, and nothing that names the account.
export async function lookupCustomer(token: string): Promise<LookupResult> {
  if (!tokenPattern.test(token)) return { error: 'invalid' };

  // The actor is the signed-in person, never a value from the page.
  const { user } = await requirePartner();
  const { data, error } = await createServiceClient().rpc('partner_lookup', {
    actor: user.id,
    lookup_token: token,
  });
  if (error || !data[0]) {
    const reason = lookupErrors[error?.code ?? ''] ?? 'failed';
    if (reason === 'failed') console.error('partner_lookup:', error);

    return { error: reason };
  }

  return {
    customerName: data[0].customer_name,
    availableText: formatBonus(data[0].available, await getPanelLocale()),
  };
}

const requestErrors: Record<string, RequestError> = {
  YM005: 'amount',
  YM006: 'notEnough',
  YM007: 'notFound',
};

// Returns the error key, or an empty text when the request was made. It holds
// nothing yet: the bonus is spent only when the customer's code is typed.
export async function createRequest(
  token: string,
  amountText: string,
  requestKey: string,
): Promise<RequestError | ''> {
  const amount = parseAmount(amountText);
  if (amount === null || amount <= 0) return 'amount';

  const { user } = await requirePartner();
  const { error } = await createServiceClient().rpc('create_redemption', {
    actor: user.id,
    lookup_token: token,
    amount,
    request_key: requestKey,
  });
  if (error) {
    const reason = requestErrors[error.code] ?? 'failed';
    if (reason === 'failed') console.error('create_redemption:', error);

    return reason;
  }

  revalidatePath('/partner');

  return '';
}

export type ConfirmResult = { key: OutcomeKey; triesLeft: number };

// A wrong code is an answer and not an error: the database keeps the try.
export async function confirmCode(
  requestId: string,
  code: string,
): Promise<ConfirmResult> {
  if (!codePattern.test(code)) return { key: 'invalidCode', triesLeft: 0 };

  const { user } = await requirePartner();
  const { data, error } = await createServiceClient().rpc(
    'confirm_redemption',
    { target: requestId, actor: user.id, code },
  );
  if (error || !data[0]) {
    console.error('confirm_redemption:', error);

    return { key: 'failed', triesLeft: 0 };
  }

  revalidatePath('/partner');
  revalidatePath('/partner/report');

  return {
    key: outcomeKeys[data[0].outcome] ?? 'failed',
    triesLeft: data[0].tries_left,
  };
}

// Returns true when the request was cancelled.
export async function cancelRequest(requestId: string) {
  const { user } = await requirePartner();
  const { error } = await createServiceClient().rpc('cancel_redemption', {
    target: requestId,
    actor: user.id,
  });
  if (error) console.error('cancel_redemption:', error);

  revalidatePath('/partner');

  return !error;
}
