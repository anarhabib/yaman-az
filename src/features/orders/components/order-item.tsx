import { useLocale, useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge';
import { formatDate, formatPrice } from '@/utils/format';

import type { BonusOffer } from '@/features/bonus/bonus-offer';
import { OrderBonus } from '@/features/bonus/components/order-bonus';

import type { MyOrder } from '../order-repository';

type OrderItemProps = { order: MyOrder; bonusOffer: BonusOffer | null };

export function OrderItem({ order, bonusOffer }: OrderItemProps) {
  const locale = useLocale();
  const translate = useTranslations('orders');

  return (
    <li className="flex flex-col gap-1.5 border-t pt-4 first:border-t-0 first:pt-0">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg">{order.title}</h3>
        <Badge variant="secondary">{translate(`status.${order.status}`)}</Badge>
      </div>
      <p className="text-muted-foreground">
        {formatDate(order.startDate, locale)} –{' '}
        {formatDate(order.endDate, locale)}
      </p>
      <p className="flex flex-wrap justify-between gap-2">
        <span>{translate('persons', { count: order.persons })}</span>
        <span className="font-semibold">
          {formatPrice(order.total, order.currency, locale)}
        </span>
      </p>
      <OrderBonus order={order} offer={bonusOffer} />
    </li>
  );
}
