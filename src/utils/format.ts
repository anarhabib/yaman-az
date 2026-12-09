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

const bakuTime = new Intl.DateTimeFormat('az', {
  timeZone: 'Asia/Baku',
  dateStyle: 'short',
  timeStyle: 'short',
});

// A stored moment, as the staff in Baku read it.
export function formatDateTime(timestamp: string): string {
  return bakuTime.format(new Date(timestamp));
}

// A stored moment as a calendar day in Baku, in the reader's language.
export function formatMomentDate(timestamp: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Baku',
  }).format(new Date(timestamp));
}
