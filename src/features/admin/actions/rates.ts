'use server';

import { revalidatePath } from 'next/cache';

import { getAdminText } from '../admin-text.server';
import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';
import { readText } from '../form/read-form';
import type { FormState } from './save';

export async function saveRates(_state: FormState, form: FormData) {
  const adminText = await getAdminText();
  const { supabase } = await requireStaff();
  const rows = ['USD', 'EUR'].map((currency) => ({
    currency,
    rate_to_azn: Number(readText(form, currency)),
    updated_at: new Date().toISOString(),
  }));
  if (rows.some((row) => !(row.rate_to_azn > 0))) {
    return { errors: [adminText.rates.positive] };
  }

  const { error } = await supabase.from('exchange_rates').upsert(rows);
  if (error) return { errors: [await describeDbError(error)] };

  revalidatePath('/admin/rates');

  return { errors: [] };
}
