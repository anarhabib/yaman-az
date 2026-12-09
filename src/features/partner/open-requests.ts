import 'server-only';

import { formatBonus } from '@/features/bonus/format-bonus';
import { createServiceClient } from '@/lib/supabase/service-client';

export type OpenRequest = {
  id: string;
  customerName: string;
  // Made here: the server and the browser format numbers differently.
  amountText: string;
  expiresAt: string;
  isCodeShown: boolean;
  triesLeft: number;
};

// The requests of the worker's partner that wait for a code.
export async function readOpenRequests(userId: string, locale: string) {
  const { data, error } = await createServiceClient().rpc('partner_requests', {
    actor: userId,
  });
  if (error) throw new Error(`partner requests: ${error.message}`);

  return data.map((request): OpenRequest => ({
    id: request.id,
    customerName: request.customer_name,
    amountText: formatBonus(request.amount, locale),
    expiresAt: request.expires_at,
    isCodeShown: request.code_shown,
    triesLeft: request.tries_left,
  }));
}
