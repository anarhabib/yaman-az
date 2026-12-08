import { notFound } from 'next/navigation';

import { getRates } from '@/features/tours/rates-repository';
import { findTour } from '@/features/tours/tour-repository';
import type { Locale } from '@/types/tour';

import { TourDetails } from './tour-details';
import { TourHero } from './tour-hero';

export default async function TourPage({
  params,
}: PageProps<'/[locale]/turlar/[slug]'>) {
  const { slug, locale } = await params;
  const [tour, rates] = await Promise.all([findTour(slug), getRates()]);
  if (!tour) notFound();

  return (
    <>
      <TourHero tour={tour} locale={locale as Locale} rates={rates} />
      <TourDetails tour={tour} locale={locale as Locale} />
    </>
  );
}
