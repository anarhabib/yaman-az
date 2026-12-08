import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';

export async function loadInfoPage(id: string) {
  const { supabase } = await requireStaff();
  if (id === 'yeni') return null;

  const { data } = await supabase
    .from('info_pages')
    .select('*, info_page_translations (*)')
    .eq('id', id)
    .maybeSingle();
  if (!data) notFound();

  return data;
}
