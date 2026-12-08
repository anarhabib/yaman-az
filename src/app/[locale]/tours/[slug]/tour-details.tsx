import { OrderForm } from '@/features/orders/components/order-form';
import type { OrderDefaults } from '@/features/orders/order-defaults';
import { DepartureList } from '@/features/tours/components/departure-list';
import { Gallery } from '@/features/tours/components/gallery';
import { Inclusions } from '@/features/tours/components/inclusions';
import type { Locale, Tour } from '@/types/tour';
import { formatDate } from '@/utils/format';

type TourDetailsProps = {
  tour: Tour;
  locale: Locale;
  defaults: OrderDefaults;
};

export function TourDetails({ tour, locale, defaults }: TourDetailsProps) {
  const title = tour.title[locale];
  const departures = tour.departures.map(({ id, startDate }) => ({
    id,
    label: formatDate(startDate, locale),
  }));

  return (
    <div className="wrap mt-8 grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="flex min-w-0 flex-col gap-8">
        <p className="text-xl md:text-2xl">{tour.summary[locale]}</p>
        <Gallery images={tour.images} title={title} />
        <DepartureList departures={tour.departures} />
        <Inclusions tour={tour} />
      </div>
      <OrderForm
        key={tour.slug}
        tourTitle={title}
        departures={departures}
        defaults={defaults}
      />
    </div>
  );
}
