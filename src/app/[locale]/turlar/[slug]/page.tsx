import { notFound } from 'next/navigation';

import { findTour } from '@/features/tours/tour-repository';
import type { Locale } from '@/types/tour';

import { TourDetails } from './tour-details';

export default async function TourPage({
  params,
}: PageProps<'/[locale]/turlar/[slug]'>) {
  const { slug, locale } = await params;
  const tour = await findTour(slug);
  if (!tour) notFound();

  return <TourDetails tour={tour} locale={locale as Locale} />;
}
