import type { Departure, Region, Tour } from '@/types/tour';

import { toAzn } from './price';

export type TourFilters = {
  region?: Region;
  country?: string;
  from?: string;
  to?: string;
  maxPrice?: number;
  stars?: number;
};

function matchesTour(tour: Tour, filters: TourFilters): boolean {
  if (filters.region && tour.region !== filters.region) return false;
  if (filters.country && tour.countryCode !== filters.country) return false;

  return !filters.stars || tour.hotelStars === filters.stars;
}

function matchesDeparture(departure: Departure, filters: TourFilters): boolean {
  if (filters.from && departure.startDate < filters.from) return false;
  if (filters.to && departure.startDate > filters.to) return false;

  return !filters.maxPrice || toAzn(departure) <= filters.maxPrice;
}

// Date and price must be satisfied by the same departure.
export function filterTours(tours: Tour[], filters: TourFilters): Tour[] {
  return tours
    .filter((tour) => matchesTour(tour, filters))
    .map((tour) => ({
      ...tour,
      departures: tour.departures.filter((departure) =>
        matchesDeparture(departure, filters),
      ),
    }))
    .filter((tour) => tour.departures.length > 0);
}
