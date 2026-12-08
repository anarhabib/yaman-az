import { type Locale, locales } from '@/types/tour';

type Translation = { locale: string };

// A missing or empty translation falls back to Azerbaijani.
export function localize<Row extends Translation, Value>(
  rows: Row[],
  pick: (row: Row) => Value,
  empty: Value,
): Record<Locale, Value> {
  const read = (locale: Locale) => {
    const row = rows.find((candidate) => candidate.locale === locale);

    return row ? pick(row) : undefined;
  };
  const isFilled = (value: Value | undefined) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value);
  const fallback = read('az') ?? empty;
  const entries = locales.map((locale) => {
    const value = read(locale);

    return [locale, isFilled(value) ? value : fallback];
  });

  return Object.fromEntries(entries) as Record<Locale, Value>;
}
