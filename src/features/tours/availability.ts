import type { Departure, Tour } from '@/types/tour';

export function getUpcomingDepartures(tour: Tour, today: string): Departure[] {
  return tour.departures
    .filter((departure) => departure.startDate >= today)
    .sort((first, second) => first.startDate.localeCompare(second.startDate));
}

// A tour stays visible only while it has a departure that has not passed.
export function getAvailableTours(tours: Tour[], today: string): Tour[] {
  return tours
    .map((tour) => ({
      ...tour,
      departures: getUpcomingDepartures(tour, today),
    }))
    .filter((tour) => tour.departures.length > 0);
}
