import { useLocale, useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import type { Locale, Rates, Tour } from '@/types/tour';
import { formatDate, formatPrice } from '@/utils/format';

import { getCheapestDeparture } from '../price';
import { TourCardImage } from './tour-card-image';

export function TourCard({ tour, rates }: { tour: Tour; rates: Rates }) {
  const locale = useLocale() as Locale;
  const translate = useTranslations('tours');
  const cheapest = getCheapestDeparture(tour.departures, rates);
  const price = formatPrice(cheapest.price, cheapest.currency, locale);

  return (
    <article className="group border-line relative flex flex-col overflow-hidden rounded-xl border bg-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none">
      <TourCardImage src={tour.images[0]} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-xl">
          <Link
            href={`/turlar/${tour.slug}`}
            className="after:absolute after:inset-0"
          >
            {tour.title[locale]}
          </Link>
        </h3>
        <p className="text-muted">{tour.summary[locale]}</p>
        <p className="text-muted text-base">
          {formatDate(tour.departures[0].startDate, locale)} ·{' '}
          {translate('stars', { count: tour.hotelStars })}
        </p>
        <p className="font-display text-brand-ink mt-auto text-xl font-bold">
          {translate('priceFrom', { price })}
        </p>
      </div>
    </article>
  );
}
