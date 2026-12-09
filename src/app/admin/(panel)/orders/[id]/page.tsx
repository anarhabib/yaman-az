import { OrderStatusBadge } from '@/features/admin/components/order-status-badge';
import type { OrderStatus } from '@/features/orders/order-repository';

import { loadOrder } from './load-order';
import { OrderActions } from './order-actions';
import { OrderBonusForm } from './order-bonus-form';
import { OrderDetails } from './order-details';
import { OrderHistory } from './order-history';

export default async function AdminOrderPage({
  params,
}: PageProps<'/admin/orders/[id]'>) {
  const { order, history, suggestedRate, bonus } = await loadOrder(
    (await params).id,
  );
  const titles = order.tour_titles as { az?: string };

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl">{titles.az}</h1>
        <OrderStatusBadge status={order.status as OrderStatus} />
      </div>
      <OrderDetails order={order} />
      {/* The key drops the previous step's form state. */}
      <OrderActions
        key={order.status}
        order={order}
        suggestedRate={suggestedRate}
      />
      {bonus && <OrderBonusForm orderId={order.id} bonus={bonus} />}
      <OrderHistory history={history} />
    </>
  );
}
