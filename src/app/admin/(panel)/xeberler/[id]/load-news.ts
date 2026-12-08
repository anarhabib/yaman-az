import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';

export async function loadNews(id: string) {
  const { supabase } = await requireStaff();
  if (id === 'yeni') return null;

  const { data } = await supabase
    .from('news')
    .select('*, news_translations (*)')
    .eq('id', id)
    .maybeSingle();
  if (!data) notFound();

  return data;
}
