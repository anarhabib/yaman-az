import { useLocale, useTranslations } from 'next-intl';

import type { MyOrder } from '@/features/orders/order-repository';

import type { BonusOffer } from '../bonus-offer';
import { formatBonus } from '../format-bonus';
import { ApplyBonusForm } from './apply-bonus-form';

const boxStyle = 'bg-muted flex flex-col gap-3 rounded-xl p-3';

function AppliedBonus({ order }: { order: MyOrder }) {
  const locale = useLocale();
  const translate = useTranslations('bonus.apply');

  return (
    <div className={boxStyle}>
      <p>
        {translate('applied', {
          amount: formatBonus(order.bonusApplied, locale),
        })}
      </p>
      {order.amountDue !== null && (
        <p className="font-semibold">
          {translate('due', { amount: formatBonus(order.amountDue, locale) })}
        </p>
      )}
    </div>
  );
}

function OfferBox({ order, offer }: { order: MyOrder; offer: BonusOffer }) {
  const translate = useTranslations('bonus.apply');

  return (
    <div className={boxStyle}>
      <h4 className="font-semibold">{translate('title')}</h4>
      {offer.kind === 'form' ? (
        <ApplyBonusForm orderId={order.id} max={offer.max} />
      ) : (
        <p className="text-muted-foreground">
          {translate('afterConfirmation')}
        </p>
      )}
    </div>
  );
}

type OrderBonusProps = { order: MyOrder; offer: BonusOffer | null };

// What the order says about bonus: what it already took, or a way to spend.
export function OrderBonus({ order, offer }: OrderBonusProps) {
  const isApplied = order.bonusApplied > 0 && order.status !== 'cancelled';
  if (isApplied) return <AppliedBonus order={order} />;

  return offer ? <OfferBox order={order} offer={offer} /> : null;
}
