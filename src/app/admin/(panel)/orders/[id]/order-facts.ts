import { adminText } from '@/features/admin/admin-text';
import type { Currency } from '@/types/tour';
import { formatDate, formatDateTime, formatPrice } from '@/utils/format';

import type { OrderPageData } from './load-order';

type Order = OrderPageData['order'];

export type Fact = { label: string; value: string; href?: string };

const text = adminText.orders;

function contactFacts(order: Order): (Fact | false)[] {
  return [
    { label: text.name, value: order.contact_name },
    order.phone !== null && {
      label: text.phone,
      value: order.phone,
      href: `tel:${order.phone}`,
    },
    order.email !== null && {
      label: text.email,
      value: order.email,
      href: `mailto:${order.email}`,
    },
    {
      label: text.account,
      value: order.customer_id ? text.registered : text.guest,
    },
  ];
}

// The AZN amounts are empty until a foreign currency order is confirmed.
function moneyFacts(order: Order): (Fact | false)[] {
  const price = formatPrice(order.subtotal, order.currency as Currency, 'az');
  const azn = (amount: number) => formatPrice(amount, 'AZN', 'az');
  const isForeign = order.currency !== 'AZN';

  return [
    { label: text.price, value: price },
    isForeign &&
      order.exchange_rate !== null && {
        label: text.rate,
        value: String(order.exchange_rate),
      },
    isForeign &&
      order.subtotal_azn !== null && {
        label: text.priceAzn,
        value: azn(order.subtotal_azn),
      },
    order.bonus_applied > 0 && {
      label: text.bonusApplied,
      value: azn(order.bonus_applied),
    },
    order.amount_due !== null && {
      label: text.amountDue,
      value: azn(order.amount_due),
    },
  ];
}

export function orderFacts(order: Order): Fact[] {
  const start = formatDate(order.start_date, 'az');
  const end = formatDate(order.end_date, 'az');
  const facts = [
    ...contactFacts(order),
    { label: text.dates, value: `${start} – ${end}` },
    { label: text.travellers, value: String(order.persons) },
    ...moneyFacts(order),
    { label: text.created, value: formatDateTime(order.created_at) },
  ];

  return facts.filter((fact): fact is Fact => fact !== false);
}
