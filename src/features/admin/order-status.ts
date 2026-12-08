import type { OrderStatus } from '@/features/orders/order-repository';

export const orderStatuses: OrderStatus[] = [
  'new',
  'confirmed',
  'completed',
  'cancelled',
];

export function isOrderStatus(value: unknown): value is OrderStatus {
  return orderStatuses.includes(value as OrderStatus);
}
