'use server';

import { getLocale } from 'next-intl/server';

import { requireAccount } from '@/features/auth/current-account';
import { createServiceClient } from '@/lib/supabase/service-client';

import {
  type PendingRedemption,
  readPendingRedemptions,
} from '../redemption-repository';

// Keys under "bonus.redemption.errors" in the message files.
export type CodeError = 'expired' | 'shown' | 'failed';

export type CodeResult = { code: string } | { error: CodeError };

const errorByCode: Record<string, CodeError> = {
  YM003: 'expired',
  YM005: 'shown',
};

// The customer's own requests. The cabinet asks again every few seconds, so
// that a new request shows up without a reload.
export async function fetchPendingRedemptions(): Promise<PendingRedemption[]> {
  const { user } = await requireAccount();

  return readPendingRedemptions(user.id, await getLocale());
}

// The code is made and shown here once; the database keeps only its hash.
export async function revealRedemptionCode(
  requestId: string,
): Promise<CodeResult> {
  // The actor is the signed-in person, never a value from the page.
  const { user } = await requireAccount();
  const { data, error } = await createServiceClient().rpc(
    'show_redemption_code',
    { target: requestId, actor: user.id },
  );
  if (error || !data) {
    const reason = errorByCode[error?.code ?? ''] ?? 'failed';
    if (reason === 'failed') console.error('show_redemption_code:', error);

    return { error: reason };
  }

  return { code: data };
}
