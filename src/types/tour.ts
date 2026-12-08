export const locales = ['az', 'ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export type LocalizedText = Record<Locale, string>;

export type Region = 'azerbaijan' | 'turkey' | 'world';

export type Currency = 'AZN' | 'USD' | 'EUR';

export type Departure = {
  startDate: string;
  endDate: string;
  price: number;
  currency: Currency;
};

export type Tour = {
  slug: string;
  region: Region;
  countryCode: 'AZ' | 'TR' | 'AE' | 'IT';
  hotelName: string;
  hotelStars: 3 | 4 | 5;
  isFeatured: boolean;
  images: string[];
  title: LocalizedText;
  summary: LocalizedText;
  included: Record<Locale, string[]>;
  excluded: Record<Locale, string[]>;
  departures: Departure[];
};
