import { useLocale } from 'next-intl';

import { CardPending } from '@/components/motion/card-pending';
import { IntentLink } from '@/components/motion/intent-link';
import { Card } from '@/components/ui/card';
import type { Locale, Tour } from '@/types/tour';

import { CardArrow } from './card-arrow';
import { TourPhoto } from './tour-photo';

export function HeroTourCard({ tour }: { tour: Tour }) {
  const locale = useLocale() as Locale;

  return (
    <Card className="group motion-safe:animate-rise relative w-full max-w-80 gap-3 justify-self-center p-2 [animation-delay:240ms] lg:w-80">
      <TourPhoto tour={tour} className="aspect-5/4 lg:aspect-square" />
      <div className="flex items-center justify-between gap-3 px-2 pb-1">
        <p className="text-lg leading-tight font-medium">
          <IntentLink
            href={`/turlar/${tour.slug}`}
            className="after:absolute after:inset-0"
          >
            {tour.title[locale]}
            <CardPending />
          </IntentLink>
        </p>
        <CardArrow />
      </div>
    </Card>
  );
}
