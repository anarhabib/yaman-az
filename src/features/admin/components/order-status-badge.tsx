import { Badge } from '@/components/ui/badge';
import type { OrderStatus } from '@/features/orders/order-repository';

import { adminText } from '../admin-text';

const variants = {
  new: 'default',
  confirmed: 'secondary',
  completed: 'outline',
  cancelled: 'destructive',
} as const;

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={variants[status]}>{adminText.orderStatus[status]}</Badge>
  );
}
