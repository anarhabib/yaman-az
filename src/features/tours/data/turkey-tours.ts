import type { Tour } from '@/types/tour';

import { flightExcluded, flightIncluded } from './shared-lists';

const base = {
  region: 'turkey',
  countryCode: 'TR',
  included: flightIncluded,
  excluded: flightExcluded,
} as const;

export const turkeyTours: Tour[] = [
  {
    ...base,
    slug: 'istanbul-4-gece',
    hotelName: 'Nümunə Boğaz Hotel',
    hotelStars: 4,
    isFeatured: true,
    images: ['istanbul.jpg', 'istanbul-tower.jpg'],
    title: {
      az: 'İstanbul, 4 gecə',
      ru: 'Стамбул, 4 ночи',
      en: 'Istanbul, 4 nights',
    },
    summary: {
      az: 'Boğaz gəzintisi və tarixi yarımada.',
      ru: 'Прогулка по Босфору и исторический полуостров.',
      en: 'A Bosphorus cruise and the historic peninsula.',
    },
    departures: [
      // Already passed: shows that old departures disappear on their own.
      {
        startDate: '2026-10-10',
        endDate: '2026-10-14',
        price: 520,
        currency: 'USD',
      },
      {
        startDate: '2027-03-05',
        endDate: '2027-03-09',
        price: 560,
        currency: 'USD',
      },
    ],
  },
  {
    ...base,
    slug: 'antalya-yay',
    hotelName: 'Nümunə Lara Resort',
    hotelStars: 5,
    isFeatured: true,
    images: ['antalya.jpg'],
    title: {
      az: 'Antalyada yay tətili',
      ru: 'Летний отдых в Анталье',
      en: 'Summer in Antalya',
    },
    summary: {
      az: 'Dəniz kənarında 7 gecə.',
      ru: '7 ночей у моря.',
      en: '7 nights by the sea.',
    },
    departures: [
      {
        startDate: '2027-06-12',
        endDate: '2027-06-19',
        price: 890,
        currency: 'USD',
      },
      {
        startDate: '2027-07-10',
        endDate: '2027-07-17',
        price: 990,
        currency: 'USD',
      },
    ],
  },
  {
    ...base,
    slug: 'kappadokiya',
    hotelName: 'Nümunə Qaya Hotel',
    hotelStars: 4,
    isFeatured: false,
    images: ['cappadocia.jpg'],
    title: {
      az: 'Kappadokiya',
      ru: 'Каппадокия',
      en: 'Cappadocia',
    },
    summary: {
      az: 'Qaya evləri və hava şarları mənzərəsi, 3 gecə.',
      ru: 'Пещерные дома и воздушные шары, 3 ночи.',
      en: 'Cave houses and hot air balloons, 3 nights.',
    },
    departures: [
      {
        startDate: '2027-04-23',
        endDate: '2027-04-26',
        price: 480,
        currency: 'USD',
      },
    ],
  },
];
