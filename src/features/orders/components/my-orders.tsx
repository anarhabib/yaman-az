import { getLocale, getTranslations } from 'next-intl/server';

import { AccountLink } from '@/features/auth/components/account-link';
import { requireAccount } from '@/features/auth/current-account';
import { bonusOffer } from '@/features/bonus/bonus-offer';
import {
  readBalance,
  readCurrentRule,
} from '@/features/bonus/bonus-repository';
import type { Locale } from '@/types/tour';

import { getMyOrders } from '../order-repository';
import { OrderItem } from './order-item';

async function readBonusLimits() {
  const { supabase, user } = await requireAccount();
  const [{ balance }, rule] = await Promise.all([
    readBalance(supabase, user.id),
    readCurrentRule(supabase),
  ]);

  return { balance, maxSpendPercent: rule.maxSpendPercent };
}

export async function MyOrders() {
  const locale = (await getLocale()) as Locale;
  const [orders, limits] = await Promise.all([
    getMyOrders(locale),
    readBonusLimits(),
  ]);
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
            <OrderItem
              key={order.id}
              order={order}
              bonusOffer={bonusOffer(order, limits)}
            />
          ))}
        </ul>
      )}
    </>
  );
}
