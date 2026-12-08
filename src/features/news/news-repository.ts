import { getImageUrl } from '@/lib/supabase/image-url';
import { createPublicClient } from '@/lib/supabase/public-client';
import type { LocalizedText } from '@/types/tour';
import { localize } from '@/utils/localize';

export type NewsItem = {
  slug: string;
  publishedAt: string;
  image: string | null;
  title: LocalizedText;
  body: LocalizedText;
};

export async function getNews(limit = 50): Promise<NewsItem[]> {
  const { data, error } = await createPublicClient()
    .from('news')
    .select('slug, published_at, image_path, news_translations (*)')
    .order('published_at', { ascending: false })
    .limit(limit);
  if (error) throw new Error(`News could not be loaded: ${error.message}`);

  return data.map((row) => ({
    slug: row.slug,
    publishedAt: row.published_at,
    image: row.image_path ? getImageUrl(row.image_path) : null,
    title: localize(row.news_translations, (text) => text.title, ''),
    body: localize(row.news_translations, (text) => text.body, ''),
  }));
}
