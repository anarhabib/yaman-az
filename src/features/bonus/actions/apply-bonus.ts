'use server';

import { revalidatePath } from 'next/cache';

import { requireAccount } from '@/features/auth/current-account';
import { createServiceClient } from '@/lib/supabase/service-client';

import { parseAmount } from '../spend-limit';

// Keys under "bonus.apply.errors" in the message files.
export type ApplyBonusError =
  'amount' | 'notAllowed' | 'notEnough' | 'unavailable' | 'failed';

const errorByCode: Record<string, ApplyBonusError> = {
  YM003: 'unavailable',
  YM005: 'notAllowed',
  YM006: 'notEnough',
};

// Returns the error key, or an empty text when the bonus was applied.
export async function applyBonus(
  orderId: string,
  amountText: string,
): Promise<ApplyBonusError | ''> {
  const amount = parseAmount(amountText);
  if (amount === null || amount <= 0) return 'amount';

  // The actor is the signed-in person, never a value from the form.
  const { user } = await requireAccount();
  const { error } = await createServiceClient().rpc('apply_order_bonus', {
    target: orderId,
    actor: user.id,
    amount,
  });
  if (error) {
    const reason = errorByCode[error.code] ?? 'failed';
    if (reason === 'failed') console.error('apply_order_bonus:', error.message);

    return reason;
  }

  revalidatePath('/[locale]/account', 'page');

  return '';
}
