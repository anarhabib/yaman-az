import { useLocale, useTranslations } from 'next-intl';

import { formatMomentDate } from '@/utils/format';

import type { BonusLot } from '../bonus-repository';
import { formatBonus } from '../format-bonus';

export function LotList({ lots }: { lots: BonusLot[] }) {
  const locale = useLocale();
  const translate = useTranslations('bonus.lots');

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl">{translate('title')}</h2>
      {lots.length === 0 ? (
        <p className="text-muted-foreground">{translate('empty')}</p>
      ) : (
        <ul className="flex flex-col">
          {lots.map((lot) => (
            <li
              key={lot.id}
              className="flex flex-wrap justify-between gap-2 border-t py-2 first:border-t-0"
            >
              <span className="font-semibold">
                {formatBonus(lot.remaining, locale)}
              </span>
              <span className="text-muted-foreground">
                {translate('until', {
                  date: formatMomentDate(lot.expiresAt, locale),
                })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
