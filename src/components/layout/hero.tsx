import { HeroTourCard } from '@/features/tours/components/hero-tour-card';
import { getCountryCodes } from '@/features/tours/country-codes';
import type { Tour } from '@/types/tour';

import { HeroBackdrop } from './hero-backdrop';
import { HeroIntro } from './hero-intro';
import { HeroStats } from './hero-stats';

export function Hero({ tours }: { tours: Tour[] }) {
  const featured = tours.find((tour) => tour.isFeatured) ?? tours[0];

  return (
    <section className="p-(--frame-inset)">
      <div className="bg-ink relative isolate flex min-h-176 overflow-hidden rounded-3xl lg:h-[calc(100svh-var(--frame-inset)*2)] lg:max-h-232">
        <HeroBackdrop />
        <div className="wrap grid content-end gap-10 pt-[calc(25vw+7rem)] pb-6 sm:pb-10 lg:grid-cols-[1fr_auto_1fr] lg:content-stretch lg:items-center lg:gap-8 lg:pt-32">
          <HeroIntro />
          {featured && <HeroTourCard tour={featured} />}
          <HeroStats
            tours={tours.length}
            countries={getCountryCodes(tours).length}
          />
        </div>
      </div>
    </section>
  );
}
