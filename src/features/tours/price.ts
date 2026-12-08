import type { Currency, Departure } from '@/types/tour';

// Indicative rates, used only to compare and filter prices.
const aznRates: Record<Currency, number> = {
  AZN: 1,
  USD: 1.7,
  EUR: 1.95,
};

export function toAzn(departure: Departure): number {
  return departure.price * aznRates[departure.currency];
}

export function getCheapestDeparture(departures: Departure[]): Departure {
  return departures.reduce((cheapest, departure) =>
    toAzn(departure) < toAzn(cheapest) ? departure : cheapest,
  );
}
