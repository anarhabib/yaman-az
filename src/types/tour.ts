export const locales = ['az', 'ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export type LocalizedText = Record<Locale, string>;

export const regions = ['azerbaijan', 'turkey', 'world'] as const;

export type Region = (typeof regions)[number];

export const currencies = ['AZN', 'USD', 'EUR'] as const;

export type Currency = (typeof currencies)[number];

export type Rates = Record<Currency, number>;

export type Departure = {
  id: string;
  startDate: string;
  endDate: string;
  price: number;
  currency: Currency;
};

export type Tour = {
  slug: string;
  region: Region;
  countryCode: string;
  hotelName: string;
  hotelStars: number;
  isFeatured: boolean;
  images: string[];
  title: LocalizedText;
  summary: LocalizedText;
  included: Record<Locale, string[]>;
  excluded: Record<Locale, string[]>;
  departures: Departure[];
};
