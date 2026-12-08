import type { Departure, Rates } from '@/types/tour';

export function toAzn(departure: Departure, rates: Rates): number {
  return departure.price * rates[departure.currency];
}

export function getCheapestDeparture(
  departures: Departure[],
  rates: Rates,
): Departure {
  return departures.reduce((cheapest, departure) =>
    toAzn(departure, rates) < toAzn(cheapest, rates) ? departure : cheapest,
  );
}
