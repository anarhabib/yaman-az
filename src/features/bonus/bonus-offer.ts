import type { OrderStatus } from '@/features/orders/order-repository';

import { maxSpendable } from './spend-limit';

export type BonusOrder = {
  status: OrderStatus;
  subtotalAzn: number | null;
  bonusApplied: number;
};

export type BonusOffer =
  // The form, with the most that can be spent.
  | { kind: 'form'; max: number }
  // A USD or EUR order has no AZN price until a manager confirms it.
  | { kind: 'after-confirmation' };

type OfferLimits = { balance: number; maxSpendPercent: number };

// What the cabinet shows under an order about spending bonus on it. It
// mirrors the checks of apply_order_bonus, which still decides.
export function bonusOffer(
  order: BonusOrder,
  limits: OfferLimits,
): BonusOffer | null {
  const isOpen = order.status === 'new' || order.status === 'confirmed';
  if (!isOpen || order.bonusApplied > 0 || limits.balance <= 0) return null;

  if (order.subtotalAzn === null) return { kind: 'after-confirmation' };

  const max = maxSpendable({
    subtotalAzn: order.subtotalAzn,
    maxSpendPercent: limits.maxSpendPercent,
    balance: limits.balance,
  });

  return max > 0 ? { kind: 'form', max } : null;
}
