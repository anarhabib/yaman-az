import type { Departure, Tour } from '@/types/tour';

const text = { az: 'a', ru: 'r', en: 'e' };

const list = { az: [], ru: [], en: [] };

export function buildTour(slug: string, departures: Departure[]): Tour {
  return {
    slug,
    region: 'turkey',
    countryCode: 'TR',
    hotelName: 'Test Hotel',
    hotelStars: 4,
    isFeatured: false,
    images: [],
    title: text,
    summary: text,
    included: list,
    excluded: list,
    departures,
  };
}
