import { cache } from 'react';

import { createPublicClient } from '@/lib/supabase/public-client';
import type { Rates } from '@/types/tour';

async function loadRates(): Promise<Rates> {
  const { data, error } = await createPublicClient()
    .from('exchange_rates')
    .select('currency, rate_to_azn');
  if (error) throw new Error(`Rates could not be loaded: ${error.message}`);

  const entries = data.map((row) => [row.currency, Number(row.rate_to_azn)]);

  return { AZN: 1, ...Object.fromEntries(entries) } as Rates;
}

export const getRates = cache(loadRates);
