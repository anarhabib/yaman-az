import { getAdminText } from '@/features/admin/admin-text.server';
import { requireStaff } from '@/features/admin/auth';
import { ContentList } from '@/features/admin/components/content-list';

export default async function AdminNewsPage() {
  const adminText = await getAdminText();
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from('news')
    .select('id, slug, status, published_at, news_translations (locale, title)')
    .order('published_at', { ascending: false });
  if (error) throw new Error(error.message);

  const items = data.map((item) => ({
    id: item.id,
    status: item.status,
    title:
      item.news_translations.find((text) => text.locale === 'az')?.title ??
      item.slug,
    note: item.published_at,
  }));

  return (
    <ContentList
      heading={adminText.sections.news}
      basePath="/admin/news"
      items={items}
    />
  );
}
