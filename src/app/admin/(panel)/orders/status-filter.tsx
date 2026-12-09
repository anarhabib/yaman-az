import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { useAdminText } from '@/features/admin/admin-text';
import { orderStatuses } from '@/features/admin/order-status';
import type { OrderStatus } from '@/features/orders/order-repository';

export function StatusFilter({ current }: { current?: OrderStatus }) {
  const adminText = useAdminText();
  const options = [undefined, ...orderStatuses];

  return (
    <nav className="mb-4 flex flex-wrap gap-2">
      {options.map((status) => (
        <Button
          key={status ?? 'all'}
          asChild
          variant={status === current ? 'default' : 'secondary'}
        >
          <Link
            href={status ? `/admin/orders?status=${status}` : '/admin/orders'}
            aria-current={status === current ? 'page' : undefined}
          >
            {status ? adminText.orderStatus[status] : adminText.orders.all}
          </Link>
        </Button>
      ))}
    </nav>
  );
}
