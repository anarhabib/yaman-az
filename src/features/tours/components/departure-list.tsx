import { useLocale, useTranslations } from 'next-intl';

import type { Departure } from '@/types/tour';
import { formatDate, formatPrice } from '@/utils/format';

export function DepartureList({ departures }: { departures: Departure[] }) {
  const locale = useLocale();
  const translate = useTranslations('tour');

  return (
    <section>
      <h2 className="mb-3 text-2xl">{translate('dates')}</h2>
      <ul className="divide-line border-line divide-y rounded-xl border">
        {departures.map((departure) => (
          <li
            key={departure.startDate}
            className="flex flex-wrap justify-between gap-2 p-4"
          >
            <span>
              {formatDate(departure.startDate, locale)} –{' '}
              {formatDate(departure.endDate, locale)}
            </span>
            <strong className="text-brand-ink">
              {formatPrice(departure.price, departure.currency, locale)} /{' '}
              {translate('perPerson')}
            </strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
