import { ViewTransition } from 'react';

import type { Rates, Tour } from '@/types/tour';

import { TourCard } from './tour-card';

export function TourGrid({ tours, rates }: { tours: Tour[]; rates: Rates }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        // Filtering fades cards in and out; the ones that stay slide over.
        <ViewTransition
          key={tour.slug}
          enter="page-in"
          exit="page-out"
          update="auto"
          default="none"
        >
          <li className="grid">
            <TourCard tour={tour} rates={rates} />
          </li>
        </ViewTransition>
      ))}
    </ul>
  );
}
