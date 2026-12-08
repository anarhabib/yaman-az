import { getImageUrl } from '@/lib/supabase/image-url';
import type { Currency, Departure, Region, Tour } from '@/types/tour';
import { localize } from '@/utils/localize';

import type { TourRow } from './tour-query';

function mapDepartures(rows: TourRow['tour_departures']): Departure[] {
  return rows.map((row) => ({
    id: row.id,
    startDate: row.start_date,
    endDate: row.end_date,
    price: Number(row.price),
    currency: row.currency as Currency,
  }));
}

function mapTexts(rows: TourRow['tour_translations']) {
  return {
    title: localize(rows, (row) => row.title, ''),
    summary: localize(rows, (row) => row.summary, ''),
    included: localize(rows, (row) => row.included, [] as string[]),
    excluded: localize(rows, (row) => row.excluded, [] as string[]),
  };
}

export function mapTour(row: TourRow): Tour {
  const images = [...row.tour_images].sort(
    (first, second) => first.sort_order - second.sort_order,
  );

  return {
    slug: row.slug,
    region: (row.countries?.region ?? 'world') as Region,
    countryCode: row.country_code,
    hotelName: row.hotel_name,
    hotelStars: row.hotel_stars,
    isFeatured: row.is_featured,
    images: images.map((image) => getImageUrl(image.path)),
    departures: mapDepartures(row.tour_departures),
    ...mapTexts(row.tour_translations),
  };
}
