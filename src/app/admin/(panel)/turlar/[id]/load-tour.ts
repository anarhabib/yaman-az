import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';

export async function loadTourForm(id: string) {
  const { supabase } = await requireStaff();
  const countries = await supabase
    .from('countries')
    .select('code')
    .order('code');
  if (id === 'yeni') return { tour: null, countries: countries.data ?? [] };

  const { data } = await supabase
    .from('tours')
    .select(
      '*, tour_translations (*), tour_departures (*), tour_images (path, sort_order)',
    )
    .eq('id', id)
    .order('start_date', { referencedTable: 'tour_departures' })
    .order('sort_order', { referencedTable: 'tour_images' })
    .maybeSingle();
  if (!data) notFound();

  return { tour: data, countries: countries.data ?? [] };
}

export type TourFormData = Awaited<ReturnType<typeof loadTourForm>>;
