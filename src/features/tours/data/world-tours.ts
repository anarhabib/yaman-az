import type { Tour } from '@/types/tour';

import { flightExcluded, flightIncluded } from './shared-lists';

const base = {
  region: 'world',
  included: flightIncluded,
  excluded: flightExcluded,
} as const;

export const worldTours: Tour[] = [
  {
    ...base,
    countryCode: 'AE',
    slug: 'dubay',
    hotelName: 'Nümunə Marina Hotel',
    hotelStars: 4,
    isFeatured: true,
    images: ['dubai.jpg', 'dubai-night.jpg'],
    title: { az: 'Dubay, 5 gecə', ru: 'Дубай, 5 ночей', en: 'Dubai, 5 nights' },
    summary: {
      az: 'Marina, çimərlik və səhra gəzintisi.',
      ru: 'Марина, пляж и прогулка по пустыне.',
      en: 'The marina, the beach and a desert trip.',
    },
    departures: [
      {
        startDate: '2027-02-20',
        endDate: '2027-02-25',
        price: 780,
        currency: 'USD',
      },
    ],
  },
  {
    ...base,
    countryCode: 'IT',
    slug: 'roma',
    hotelName: 'Nümunə Roma Hotel',
    hotelStars: 3,
    isFeatured: true,
    images: ['rome.jpg', 'rome-forum.jpg'],
    title: { az: 'Roma, 4 gecə', ru: 'Рим, 4 ночи', en: 'Rome, 4 nights' },
    summary: {
      az: 'Kolizey, Forum və köhnə küçələr.',
      ru: 'Колизей, Форум и старые улицы.',
      en: 'The Colosseum, the Forum and the old streets.',
    },
    departures: [
      {
        startDate: '2027-05-14',
        endDate: '2027-05-18',
        price: 690,
        currency: 'EUR',
      },
    ],
  },
];
