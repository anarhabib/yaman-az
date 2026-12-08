import type { Rates, Tour } from '@/types/tour';

import { TourCard } from './tour-card';

export function TourGrid({ tours, rates }: { tours: Tour[]; rates: Rates }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <li key={tour.slug} className="grid">
          <TourCard tour={tour} rates={rates} />
        </li>
      ))}
    </ul>
  );
}
