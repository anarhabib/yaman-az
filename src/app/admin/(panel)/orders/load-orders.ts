import { requireStaff } from '@/features/admin/auth';
import { pageRange, pageSize } from '@/features/admin/list-page';
import type { OrderStatus } from '@/features/orders/order-repository';

const columns = `
  id, contact_name, persons, subtotal, currency, status, tour_titles,
  start_date, created_at
` as const;

type OrderFilter = {
  status?: OrderStatus;
  customerId?: string;
  page: number;
};

export async function loadOrders({ status, customerId, page }: OrderFilter) {
  const { supabase } = await requireStaff();
  let query = supabase.from('orders').select(columns);
  if (status) query = query.eq('status', status);
  if (customerId) query = query.eq('customer_id', customerId);

  const { data, error } = await query
    .order('created_at', { ascending: false })
    .range(...pageRange(page));
  if (error) throw new Error(error.message);

  return {
    orders: data.slice(0, pageSize),
    hasNext: data.length > pageSize,
  };
}

export type ListedOrder = Awaited<
  ReturnType<typeof loadOrders>
>['orders'][number];
