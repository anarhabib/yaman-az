import type { AdminText } from '@/features/admin/admin-text';
import type { Currency } from '@/types/tour';
import { formatDate, formatDateTime, formatPrice } from '@/utils/format';

import type { OrderPageData } from './load-order';

type Order = OrderPageData['order'];

export type Fact = { label: string; value: string; href?: string };

type Text = AdminText['orders'];

function contactFacts(order: Order, text: Text): (Fact | false)[] {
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

// The rate and the AZN price are empty until a foreign currency order is
// confirmed.
function foreignFacts(
  order: Order,
  text: Text,
  azn: (amount: number) => string,
): (Fact | false)[] {
  return [
    order.exchange_rate !== null && {
      label: text.rate,
      value: String(order.exchange_rate),
    },
    order.subtotal_azn !== null && {
      label: text.priceAzn,
      value: azn(order.subtotal_azn),
    },
  ];
}

function moneyFacts(
  order: Order,
  text: Text,
  locale: string,
): (Fact | false)[] {
  const currency = order.currency as Currency;
  const price = formatPrice(order.subtotal, currency, locale);
  const azn = (amount: number) => formatPrice(amount, 'AZN', locale);
  const isForeign = order.currency !== 'AZN';

  return [
    { label: text.price, value: price },
    ...(isForeign ? foreignFacts(order, text, azn) : []),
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

export function orderFacts(order: Order, text: Text, locale: string): Fact[] {
  const start = formatDate(order.start_date, locale);
  const end = formatDate(order.end_date, locale);
  const facts = [
    ...contactFacts(order, text),
    { label: text.dates, value: `${start} – ${end}` },
    { label: text.travellers, value: String(order.persons) },
    ...moneyFacts(order, text, locale),
    { label: text.created, value: formatDateTime(order.created_at, locale) },
  ];

  return facts.filter((fact): fact is Fact => fact !== false);
}
