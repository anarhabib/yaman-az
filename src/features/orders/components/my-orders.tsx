import { getLocale, getTranslations } from 'next-intl/server';

import { AccountLink } from '@/features/auth/components/account-link';
import type { Locale } from '@/types/tour';

import { getMyOrders } from '../order-repository';
import { OrderItem } from './order-item';

export async function MyOrders() {
  const locale = (await getLocale()) as Locale;
  const orders = await getMyOrders(locale);
  const translate = await getTranslations('orders');

  return (
    <>
      {orders.length === 0 ? (
        <>
          <p className="text-muted-foreground">{translate('empty')}</p>
          <AccountLink href="/tours">{translate('browse')}</AccountLink>
        </>
      ) : (
        <ul className="flex flex-col gap-4">
          {orders.map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
        </ul>
      )}
    </>
  );
}
