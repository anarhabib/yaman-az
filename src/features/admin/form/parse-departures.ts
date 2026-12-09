import { currencies } from '@/types/tour';

import type { AdminText } from '../admin-text';
import { readList } from './read-form';

export function parseDepartures(form: FormData) {
  const ids = readList(form, 'departureId');
  const ends = readList(form, 'departureEnd');
  const prices = readList(form, 'departurePrice');
  const codes = readList(form, 'departureCurrency');

  return readList(form, 'departureStart').map((start, index) => ({
    id: ids[index] || null,
    start_date: start,
    end_date: ends[index],
    price: Number(prices[index]),
    currency: codes[index],
  }));
}

type Departure = ReturnType<typeof parseDepartures>[number];

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isValid(departure: Departure): boolean {
  const { id, start_date: start, end_date: end, price, currency } = departure;
  const hasKnownId = id === null || uuidPattern.test(id);
  const hasDates = Boolean(start && end) && end >= start;
  const hasPrice = Number.isFinite(price) && price > 0;

  return (
    hasKnownId &&
    hasDates &&
    hasPrice &&
    currencies.some((code) => code === currency)
  );
}

export function checkDepartures(
  departures: Departure[],
  adminText: AdminText,
): string[] {
  return departures.flatMap((departure, index) =>
    isValid(departure)
      ? []
      : [adminText.errors.departure.replace('{number}', String(index + 1))],
  );
}
