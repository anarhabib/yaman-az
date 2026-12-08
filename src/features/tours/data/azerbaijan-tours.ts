import type { Tour } from '@/types/tour';

import { roadExcluded, roadIncluded } from './shared-lists';

const base = {
  region: 'azerbaijan',
  countryCode: 'AZ',
  included: roadIncluded,
  excluded: roadExcluded,
} as const;

export const azerbaijanTours: Tour[] = [
  {
    ...base,
    slug: 'seki-hefte-sonu',
    hotelName: 'Nümunə Karvan Hotel',
    hotelStars: 4,
    isFeatured: true,
    images: ['sheki.jpg', 'sheki-yard.jpg'],
    title: {
      az: 'Şəkidə həftə sonu',
      ru: 'Выходные в Шеки',
      en: 'A weekend in Sheki',
    },
    summary: {
      az: 'Karvansara, Xan sarayı və köhnə şəhər, 2 gecə.',
      ru: 'Караван-сарай, ханский дворец и старый город, 2 ночи.',
      en: 'The caravanserai, the Khan’s palace and the old town, 2 nights.',
    },
    departures: [
      {
        startDate: '2027-03-19',
        endDate: '2027-03-21',
        price: 220,
        currency: 'AZN',
      },
      {
        startDate: '2027-04-16',
        endDate: '2027-04-18',
        price: 240,
        currency: 'AZN',
      },
    ],
  },
  {
    ...base,
    slug: 'sahdag-qis',
    hotelName: 'Nümunə Dağ Resort',
    hotelStars: 5,
    isFeatured: true,
    images: ['shahdag.jpg'],
    title: {
      az: 'Şahdağda qış istirahəti',
      ru: 'Зимний отдых в Шахдаге',
      en: 'Winter break in Shahdag',
    },
    summary: {
      az: 'Dağ kurortunda 3 gecə, xizək yamacları yaxınlıqda.',
      ru: '3 ночи на горном курорте рядом с лыжными склонами.',
      en: '3 nights at a mountain resort close to the ski slopes.',
    },
    departures: [
      {
        startDate: '2027-01-15',
        endDate: '2027-01-18',
        price: 390,
        currency: 'AZN',
      },
      {
        startDate: '2027-02-12',
        endDate: '2027-02-15',
        price: 420,
        currency: 'AZN',
      },
    ],
  },
  {
    ...base,
    slug: 'baki-seheri-turu',
    hotelName: 'Nümunə Sahil Hotel',
    hotelStars: 3,
    isFeatured: false,
    images: ['baku-bay.jpg', 'baku.jpg'],
    title: {
      az: 'Bakı şəhər turu',
      ru: 'Обзорный тур по Баку',
      en: 'Baku city tour',
    },
    summary: {
      az: 'İçərişəhər, bulvar və Dağüstü park, 1 gecə.',
      ru: 'Ичеришехер, бульвар и Нагорный парк, 1 ночь.',
      en: 'The Old City, the boulevard and Highland Park, 1 night.',
    },
    departures: [
      {
        startDate: '2027-05-01',
        endDate: '2027-05-02',
        price: 120,
        currency: 'AZN',
      },
    ],
  },
];
