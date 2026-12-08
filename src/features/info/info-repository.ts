import { createPublicClient } from '@/lib/supabase/public-client';
import { localize } from '@/utils/localize';

export async function getInfoPages() {
  const { data, error } = await createPublicClient()
    .from('info_pages')
    .select('slug, info_page_translations (*)')
    .order('sort_order');
  if (error) throw new Error(`Info could not be loaded: ${error.message}`);

  return data.map((row) => ({
    slug: row.slug,
    title: localize(row.info_page_translations, (text) => text.title, ''),
    body: localize(row.info_page_translations, (text) => text.body, ''),
  }));
}
