import { useLocale, useTranslations } from 'next-intl';

import { formatMomentDate } from '@/utils/format';

import type { BonusRule, BonusSummary } from '../bonus-repository';
import { formatBonus } from '../format-bonus';

type BalanceSummaryProps = { bonus: BonusSummary; rule: BonusRule };

export function BalanceSummary({ bonus, rule }: BalanceSummaryProps) {
  const locale = useLocale();
  const translate = useTranslations('bonus');

  return (
    <section className="bg-ink text-background flex flex-col gap-2 rounded-2xl p-5">
      <h2 className="text-background/80 text-base">{translate('balance')}</h2>
      <p className="text-3xl font-semibold">
        {formatBonus(bonus.balance, locale)}
      </p>
      {bonus.balance < 0 && <p>{translate('debt')}</p>}
      {bonus.nextExpiry && (
        <p className="text-background/80">
          {translate('nextExpiry', {
            date: formatMomentDate(bonus.nextExpiry, locale),
          })}
        </p>
      )}
      <p className="text-background/80 mt-2 text-sm">
        {translate('rule', {
          earn: rule.earnPercent,
          spend: rule.maxSpendPercent,
          months: rule.validMonths,
        })}
      </p>
    </section>
  );
}
