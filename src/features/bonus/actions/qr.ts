'use server';

import { revalidatePath } from 'next/cache';

import { requireAccount } from '@/features/auth/current-account';
import { createServiceClient } from '@/lib/supabase/service-client';

// Gives the customer a new code. The old one stops working at once.
// Returns true when it worked.
export async function renewQr() {
  const { user } = await requireAccount();
  const { error } = await createServiceClient().rpc('renew_customer_qr', {
    actor: user.id,
  });
  if (error) {
    console.error('renew_customer_qr:', error.message);

    return false;
  }

  revalidatePath('/[locale]/account', 'page');

  return true;
}
