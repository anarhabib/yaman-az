import Link from 'next/link';

import { TableCell, TableRow } from '@/components/ui/table';
import { adminText } from '@/features/admin/admin-text';
import { OrderStatusBadge } from '@/features/admin/components/order-status-badge';
import type { OrderStatus } from '@/features/orders/order-repository';
import type { Currency } from '@/types/tour';
import { formatDate, formatDateTime, formatPrice } from '@/utils/format';

import type { ListedOrder } from './load-orders';

export function OrderRow({ order }: { order: ListedOrder }) {
  const titles = order.tour_titles as { az?: string };
  const persons = adminText.orders.persons.replace(
    '{count}',
    String(order.persons),
  );

  return (
    <TableRow>
      <TableCell className="px-4 py-3 whitespace-normal">
        <Link
          href={`/admin/orders/${order.id}`}
          className="block py-1 font-medium hover:underline"
        >
          {order.contact_name} · {titles.az}
        </Link>
        <p className="text-muted-foreground text-sm">
          {formatDate(order.start_date, 'az')} · {persons} ·{' '}
          {formatPrice(order.subtotal, order.currency as Currency, 'az')}
        </p>
        <p className="text-muted-foreground text-sm">
          {formatDateTime(order.created_at)}
        </p>
      </TableCell>
      <TableCell className="px-4 text-right">
        <OrderStatusBadge status={order.status as OrderStatus} />
      </TableCell>
    </TableRow>
  );
}
