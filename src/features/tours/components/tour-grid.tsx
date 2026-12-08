import type { Tour } from '@/types/tour';

import { TourCard } from './tour-card';

export function TourGrid({ tours }: { tours: Tour[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <li key={tour.slug} className="grid">
          <TourCard tour={tour} />
        </li>
      ))}
    </ul>
  );
}
