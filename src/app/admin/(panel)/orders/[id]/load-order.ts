import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';
import { bonusOffer } from '@/features/bonus/bonus-offer';
import {
  readBalance,
  readCurrentRule,
} from '@/features/bonus/bonus-repository';
import type { OrderStatus } from '@/features/orders/order-repository';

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

type OrderRow = {
  customer_id: string | null;
  status: string;
  subtotal_azn: number | null;
  bonus_applied: number;
};

// What the customer's bonus can still do for this order, if anything.
async function loadBonus(supabase: Supabase, order: OrderRow) {
  if (!order.customer_id) return null;

  const [{ balance }, rule] = await Promise.all([
    readBalance(supabase, order.customer_id),
    readCurrentRule(supabase),
  ]);
  const offer = bonusOffer(
    {
      status: order.status as OrderStatus,
      subtotalAzn:
        order.subtotal_azn === null ? null : Number(order.subtotal_azn),
      bonusApplied: Number(order.bonus_applied),
    },
    { balance, maxSpendPercent: rule.maxSpendPercent },
  );

  return offer?.kind === 'form' ? { balance, max: offer.max } : null;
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

  const [history, suggestedRate, bonus] = await Promise.all([
    loadHistory(supabase, id),
    loadSuggestedRate(supabase, data.currency),
    loadBonus(supabase, data),
  ]);

  return { order: data, history, suggestedRate, bonus };
}

export type OrderPageData = Awaited<ReturnType<typeof loadOrder>>;
