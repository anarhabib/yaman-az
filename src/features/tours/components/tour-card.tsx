import { Card } from '@/components/ui/card';
import type { Rates, Tour } from '@/types/tour';

import { TourCardBody } from './tour-card-body';
import { TourPhoto } from './tour-photo';

export function TourCard({ tour, rates }: { tour: Tour; rates: Rates }) {
  return (
    <article className="group relative grid">
      <Card className="ease-smooth-out gap-3 p-2 transition-transform duration-300 group-hover:-translate-y-1 group-active:scale-99 motion-reduce:transition-none">
        <TourPhoto
          tour={tour}
          className="aspect-4/3"
          transitionName={`tour-photo-${tour.slug}`}
        />
        <TourCardBody tour={tour} rates={rates} />
      </Card>
    </article>
  );
}
