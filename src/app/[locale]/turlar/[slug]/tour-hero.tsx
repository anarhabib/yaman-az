import { useTranslations } from 'next-intl';

import { PageHero } from '@/components/common/page-hero';
import { getCheapestDeparture } from '@/features/tours/price';
import type { Locale, Rates, Tour } from '@/types/tour';
import { getCountryName } from '@/utils/country-name';
import { formatPrice } from '@/utils/format';

type TourHeroProps = { tour: Tour; locale: Locale; rates: Rates };

export function TourHero({ tour, locale, rates }: TourHeroProps) {
  const translate = useTranslations();
  const cheapest = getCheapestDeparture(tour.departures, rates);
  const price = formatPrice(cheapest.price, cheapest.currency, locale);

  return (
    <PageHero
      title={tour.title[locale]}
      image={tour.images[0]}
      transitionName={`tour-photo-${tour.slug}`}
      lead={
        <p>
          {getCountryName(tour.countryCode, locale)} · {translate('tour.hotel')}
          : {tour.hotelName}, {tour.hotelStars}★
        </p>
      }
    >
      <p className="glass motion-safe:animate-rise rounded-full px-5 py-3 text-xl [animation-delay:120ms]">
        {translate('tours.priceFrom', { price })}
      </p>
    </PageHero>
  );
}
