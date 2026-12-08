import { DepartureList } from '@/features/tours/components/departure-list';
import { Gallery } from '@/features/tours/components/gallery';
import { Inclusions } from '@/features/tours/components/inclusions';
import { InquiryForm } from '@/features/tours/components/inquiry-form';
import type { Locale, Tour } from '@/types/tour';
import { formatDate } from '@/utils/format';

export function TourDetails({ tour, locale }: { tour: Tour; locale: Locale }) {
  const title = tour.title[locale];
  const dates = tour.departures.map((item) =>
    formatDate(item.startDate, locale),
  );

  return (
    <div className="wrap mt-8 grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="flex min-w-0 flex-col gap-8">
        <p className="text-xl md:text-2xl">{tour.summary[locale]}</p>
        <Gallery images={tour.images} title={title} />
        <DepartureList departures={tour.departures} />
        <Inclusions tour={tour} />
      </div>
      <InquiryForm tourTitle={title} dates={dates} />
    </div>
  );
}
