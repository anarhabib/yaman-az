import { useTranslations } from 'next-intl';

import { DepartureList } from '@/features/tours/components/departure-list';
import { Gallery } from '@/features/tours/components/gallery';
import { Inclusions } from '@/features/tours/components/inclusions';
import { InquiryForm } from '@/features/tours/components/inquiry-form';
import type { Locale, Tour } from '@/types/tour';
import { getCountryName } from '@/utils/country-name';
import { formatDate } from '@/utils/format';

export function TourDetails({ tour, locale }: { tour: Tour; locale: Locale }) {
  const translate = useTranslations();
  const title = tour.title[locale];
  const dates = tour.departures.map((item) =>
    formatDate(item.startDate, locale),
  );

  return (
    <div className="wrap pt-8">
      <h1 className="text-4xl">{title}</h1>
      <p className="text-muted mt-2 mb-5">
        {getCountryName(tour.countryCode, locale)} · {translate('tour.hotel')}:{' '}
        {tour.hotelName}, {tour.hotelStars}★
      </p>
      <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-8">
          <Gallery images={tour.images} title={title} />
          <p className="text-xl">{tour.summary[locale]}</p>
          <DepartureList departures={tour.departures} />
          <Inclusions tour={tour} />
        </div>
        <InquiryForm tourTitle={title} dates={dates} />
      </div>
    </div>
  );
}
