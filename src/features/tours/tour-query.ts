import type { QueryData } from '@supabase/supabase-js';

import type { createPublicClient } from '@/lib/supabase/public-client';

const tourColumns = `
  slug, country_code, hotel_name, hotel_stars, is_featured,
  countries (region),
  tour_translations (locale, title, summary, included, excluded),
  tour_departures (id, start_date, end_date, price, currency),
  tour_images (path, sort_order)
` as const;

export function selectTours(client: ReturnType<typeof createPublicClient>) {
  return client.from('tours').select(tourColumns).order('created_at');
}

export type TourRow = QueryData<ReturnType<typeof selectTours>>[number];
