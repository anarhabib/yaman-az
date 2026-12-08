import { adminText } from '@/features/admin/admin-text';
import type { OrderStatus } from '@/features/orders/order-repository';
import { formatDateTime } from '@/utils/format';

import type { OrderPageData } from './load-order';

const labels = adminText.orderStatus;

function describeChange(from: string | null, to: string) {
  if (!from) return adminText.orders.received;

  return `${labels[from as OrderStatus]} → ${labels[to as OrderStatus]}`;
}

export function OrderHistory({ history }: Pick<OrderPageData, 'history'>) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl">{adminText.orders.history}</h2>
      <ol className="flex flex-col gap-2">
        {history.map((entry) => (
          <li key={entry.id}>
            <span className="font-medium">
              {describeChange(entry.from_status, entry.to_status)}
            </span>{' '}
            <span className="text-muted-foreground text-sm">
              {formatDateTime(entry.created_at)} ·{' '}
              {entry.actor ?? adminText.orders.site}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
