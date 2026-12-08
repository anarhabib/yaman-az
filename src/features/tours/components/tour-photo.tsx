import Image from 'next/image';
import { ViewTransition } from 'react';

import { cn } from '@/lib/utils';
import type { Tour } from '@/types/tour';

import { PhotoBadges } from './photo-badges';

type TourPhotoProps = {
  tour: Tour;
  className?: string;
  // Set on one photo per tour, so it can glide into the tour page.
  transitionName?: string;
};

export function TourPhoto({ tour, className, transitionName }: TourPhotoProps) {
  const photo = tour.images[0] && (
    <Image
      src={tour.images[0]}
      alt=""
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      className="ease-smooth-out object-cover transition-transform duration-500 group-hover:scale-103 motion-reduce:transition-none"
    />
  );

  return (
    <div
      className={cn('bg-muted relative overflow-hidden rounded-2xl', className)}
    >
      {transitionName ? (
        <ViewTransition name={transitionName} share="auto" default="none">
          {photo}
        </ViewTransition>
      ) : (
        photo
      )}
      <PhotoBadges tour={tour} />
    </div>
  );
}
