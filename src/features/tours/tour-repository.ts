import { cache } from 'react';

import { createPublicClient } from '@/lib/supabase/public-client';
import type { Tour } from '@/types/tour';
import { getBakuToday } from '@/utils/baku-date';

import { getAvailableTours } from './availability';
import { mapTour } from './tour-mapper';
import { selectTours } from './tour-query';

// The database already hides drafts and past departures from visitors.
async function loadTours(): Promise<Tour[]> {
  const { data, error } = await selectTours(createPublicClient());
  if (error) throw new Error(`Tours could not be loaded: ${error.message}`);

  return getAvailableTours(data.map(mapTour), getBakuToday());
}

// One query per request, however many sections of a page ask for the list.
export const getTours = cache(loadTours);

export async function getFeaturedTours(): Promise<Tour[]> {
  const tours = await getTours();

  return tours.filter((tour) => tour.isFeatured);
}

export async function findTour(slug: string): Promise<Tour | undefined> {
  const tours = await getTours();

  return tours.find((tour) => tour.slug === slug);
}
