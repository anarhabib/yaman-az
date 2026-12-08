import type { Currency } from '@/types/tour';

export function formatPrice(
  amount: number,
  currency: Currency,
  locale: string,
): string {
  const value = new Intl.NumberFormat(locale).format(amount);

  return `${value} ${currency}`;
}

export function formatDate(isoDate: string, locale: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);

  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
