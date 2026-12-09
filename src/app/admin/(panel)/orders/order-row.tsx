import Link from 'next/link';

import { TableCell, TableRow } from '@/components/ui/table';
import { useAdminText } from '@/features/admin/admin-text';
import { OrderStatusBadge } from '@/features/admin/components/order-status-badge';
import type { OrderStatus } from '@/features/orders/order-repository';
import { usePanelLocale } from '@/features/panel/panel-locale';
import type { Currency } from '@/types/tour';
import { formatDate, formatDateTime, formatPrice } from '@/utils/format';

import type { ListedOrder } from './load-orders';

function OrderFacts({ order }: { order: ListedOrder }) {
  const adminText = useAdminText();
  const locale = usePanelLocale();
  const persons = adminText.orders.persons.replace(
    '{count}',
    String(order.persons),
  );

  return (
    <>
      <p className="text-muted-foreground text-sm">
        {formatDate(order.start_date, locale)} · {persons} ·{' '}
        {formatPrice(order.subtotal, order.currency as Currency, locale)}
      </p>
      <p className="text-muted-foreground text-sm">
        {formatDateTime(order.created_at, locale)}
      </p>
    </>
  );
}

export function OrderRow({ order }: { order: ListedOrder }) {
  const titles = order.tour_titles as { az?: string };

  return (
    <TableRow>
      <TableCell className="px-4 py-3 whitespace-normal">
        <Link
          href={`/admin/orders/${order.id}`}
          className="block py-1 font-medium hover:underline"
        >
          {order.contact_name} · {titles.az}
        </Link>
        <OrderFacts order={order} />
      </TableCell>
      <TableCell className="px-4 text-right">
        <OrderStatusBadge status={order.status as OrderStatus} />
      </TableCell>
    </TableRow>
  );
}
