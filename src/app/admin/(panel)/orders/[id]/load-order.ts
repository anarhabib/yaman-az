import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';

type Supabase = Awaited<ReturnType<typeof requireStaff>>['supabase'];

async function loadHistory(supabase: Supabase, orderId: string) {
  const { data, error } = await supabase
    .from('order_status_history')
    .select('id, from_status, to_status, actor_id, created_at')
    .eq('order_id', orderId)
    .order('id');
  if (error) throw new Error(error.message);

  const actorIds = data.flatMap((entry) => entry.actor_id ?? []);
  const actors = await supabase
    .from('profiles')
    .select('id, full_name')
    .in('id', actorIds);
  if (actors.error) throw new Error(actors.error.message);

  const names = new Map(actors.data.map((row) => [row.id, row.full_name]));

  return data.map((entry) => ({
    ...entry,
    // A staff account may have no name yet.
    actor: entry.actor_id
      ? names.get(entry.actor_id) || entry.actor_id.slice(0, 8)
      : null,
  }));
}

// The manager's starting point; the rate on the confirmation form is editable.
async function loadSuggestedRate(supabase: Supabase, currency: string) {
  const { data, error } = await supabase
    .from('exchange_rates')
    .select('rate_to_azn')
    .eq('currency', currency)
    .maybeSingle();
  if (error) throw new Error(error.message);

  return data?.rate_to_azn;
}

export async function loadOrder(id: string) {
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  // A malformed id is not found either.
  if (error && error.code !== '22P02') throw new Error(error.message);
  if (!data) notFound();

  const [history, suggestedRate] = await Promise.all([
    loadHistory(supabase, id),
    loadSuggestedRate(supabase, data.currency),
  ]);

  return { order: data, history, suggestedRate };
}

export type OrderPageData = Awaited<ReturnType<typeof loadOrder>>;
