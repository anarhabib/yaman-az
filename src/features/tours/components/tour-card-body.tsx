import { useLocale, useTranslations } from 'next-intl';

import type { Locale, Rates, Tour } from '@/types/tour';
import { formatDate, formatPrice } from '@/utils/format';

import { getCheapestDeparture } from '../price';
import { CardArrow } from './card-arrow';
import { TourCardTitle } from './tour-card-title';

export function TourCardBody({ tour, rates }: { tour: Tour; rates: Rates }) {
  const locale = useLocale() as Locale;
  const translate = useTranslations('tours');
  const cheapest = getCheapestDeparture(tour.departures, rates);
  const price = formatPrice(cheapest.price, cheapest.currency, locale);

  return (
    <div className="flex flex-1 flex-col gap-2 px-2 pb-2">
      <div className="flex items-start justify-between gap-3">
        <TourCardTitle slug={tour.slug} title={tour.title[locale]} />
        <CardArrow />
      </div>
      <p className="text-muted-foreground line-clamp-2">
        {tour.summary[locale]}
      </p>
      <p className="mt-auto flex flex-wrap justify-between gap-2 pt-2">
        <span className="text-muted-foreground">
          {formatDate(tour.departures[0].startDate, locale)}
        </span>
        <strong>{translate('priceFrom', { price })}</strong>
      </p>
    </div>
  );
}
