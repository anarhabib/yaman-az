import { currencies } from '@/types/tour';

import { adminText } from '../admin-text';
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

function isValid(departure: Departure): boolean {
  const { start_date: start, end_date: end, price, currency } = departure;
  const hasDates = Boolean(start && end) && end >= start;
  const hasPrice = Number.isFinite(price) && price > 0;

  return hasDates && hasPrice && currencies.some((code) => code === currency);
}

export function checkDepartures(departures: Departure[]): string[] {
  return departures.flatMap((departure, index) =>
    isValid(departure)
      ? []
      : [adminText.errors.departure.replace('{number}', String(index + 1))],
  );
}
