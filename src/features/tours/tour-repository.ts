import type { Tour } from '@/types/tour';
import { getBakuToday } from '@/utils/baku-date';

import { getAvailableTours } from './availability';
import { azerbaijanTours } from './data/azerbaijan-tours';
import { turkeyTours } from './data/turkey-tours';
import { worldTours } from './data/world-tours';

// Stage (b) replaces this sample data with Supabase queries.
const sampleTours = [...azerbaijanTours, ...turkeyTours, ...worldTours];

export async function getTours(): Promise<Tour[]> {
  return getAvailableTours(sampleTours, getBakuToday());
}

export async function getFeaturedTours(): Promise<Tour[]> {
  const tours = await getTours();

  return tours.filter((tour) => tour.isFeatured);
}

export async function findTour(slug: string): Promise<Tour | undefined> {
  const tours = await getTours();

  return tours.find((tour) => tour.slug === slug);
}
