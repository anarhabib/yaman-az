import { requireAccount } from '@/features/auth/current-account';
import type { Currency, Locale } from '@/types/tour';

export type OrderStatus = 'new' | 'confirmed' | 'completed' | 'cancelled';

export type MyOrder = {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  persons: number;
  total: number;
  currency: Currency;
  status: OrderStatus;
  // The AZN side, which is empty for USD and EUR until a manager confirms.
  subtotalAzn: number | null;
  bonusApplied: number;
  amountDue: number | null;
};

const columns = `
  id, tour_titles, start_date, end_date, persons, subtotal, currency, status,
  subtotal_azn, bonus_applied, amount_due
` as const;

export async function getMyOrders(locale: Locale): Promise<MyOrder[]> {
  const { supabase, user } = await requireAccount();
  // Staff may read every order, so the filter is not left to RLS.
  const { data, error } = await supabase
    .from('orders')
    .select(columns)
    .eq('customer_id', user.id)
    .order('created_at', { ascending: false });
  if (error) throw new Error(`orders: ${error.message}`);

  return data.map((row) => {
    const titles = row.tour_titles as Partial<Record<Locale, string>>;

    return {
      id: row.id,
      title: titles[locale] || titles.az || '',
      startDate: row.start_date,
      endDate: row.end_date,
      persons: row.persons,
      total: Number(row.subtotal),
      currency: row.currency as Currency,
      status: row.status as OrderStatus,
      subtotalAzn: row.subtotal_azn === null ? null : Number(row.subtotal_azn),
      bonusApplied: Number(row.bonus_applied),
      amountDue: row.amount_due === null ? null : Number(row.amount_due),
    };
  });
}
