import 'server-only';

import { createServiceClient } from '@/lib/supabase/service-client';

import { formatBonus } from './format-bonus';

export type PendingRedemption = {
  id: string;
  partnerName: string;
  // Made here: the server and the browser format numbers differently.
  amountText: string;
  expiresAt: string;
  isCodeShown: boolean;
};

// The requests that partners have made and that wait for this customer. The
// function returns only the ones of the person named, and only open ones.
export async function readPendingRedemptions(
  userId: string,
  locale: string,
): Promise<PendingRedemption[]> {
  const { data, error } = await createServiceClient().rpc(
    'pending_redemptions',
    { actor: userId },
  );
  if (error) throw new Error(`pending redemptions: ${error.message}`);

  return data.map((request) => ({
    id: request.id,
    partnerName: request.partner_name,
    amountText: formatBonus(request.amount, locale),
    expiresAt: request.expires_at,
    isCodeShown: request.code_shown,
  }));
}
