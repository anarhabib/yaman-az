import { notFound } from 'next/navigation';

import { getOrderDefaults } from '@/features/orders/order-defaults';
import { buildPageMetadata } from '@/features/seo/page-metadata';
import { getRates } from '@/features/tours/rates-repository';
import { findTour } from '@/features/tours/tour-repository';
import type { Locale } from '@/types/tour';

import { TourDetails } from './tour-details';
import { TourHero } from './tour-hero';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/tours/[slug]'>) {
  const { slug, locale } = await params;
  const tour = await findTour(slug);
  if (!tour) return {};

  return buildPageMetadata({
    locale: locale as Locale,
    path: `/tours/${slug}`,
    title: tour.title[locale as Locale],
    description: tour.summary[locale as Locale],
    image: tour.images[0],
  });
}

export default async function TourPage({
  params,
}: PageProps<'/[locale]/tours/[slug]'>) {
  const { slug, locale } = await params;
  const [tour, rates] = await Promise.all([findTour(slug), getRates()]);
  if (!tour) notFound();

  const defaults = await getOrderDefaults();

  return (
    <>
      <TourHero tour={tour} locale={locale as Locale} rates={rates} />
      <TourDetails tour={tour} locale={locale as Locale} defaults={defaults} />
    </>
  );
}
