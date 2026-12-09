import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';
import { readBonusSummary } from '@/features/bonus/bonus-repository';

export async function loadCustomerBonus(id: string) {
  const { supabase, role } = await requireStaff();
  const { data: customer, error } = await supabase
    .from('profiles')
    .select('id, full_name, phone')
    .eq('id', id)
    .maybeSingle();
  // A malformed id is not found either.
  if (error && error.code !== '22P02') throw new Error(error.message);
  if (!customer) notFound();

  const bonus = await readBonusSummary(supabase, customer.id);

  return { customer, bonus, isAdmin: role === 'admin' };
}

export type CustomerBonusData = Awaited<ReturnType<typeof loadCustomerBonus>>;
