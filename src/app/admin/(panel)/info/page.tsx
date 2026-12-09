import { getAdminText } from '@/features/admin/admin-text.server';
import { requireStaff } from '@/features/admin/auth';
import { ContentList } from '@/features/admin/components/content-list';

export default async function AdminInfoPage() {
  const adminText = await getAdminText();
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from('info_pages')
    .select('id, slug, status, info_page_translations (locale, title)')
    .order('sort_order');
  if (error) throw new Error(error.message);

  const items = data.map((page) => ({
    id: page.id,
    status: page.status,
    title:
      page.info_page_translations.find((text) => text.locale === 'az')?.title ??
      page.slug,
  }));

  return (
    <ContentList
      heading={adminText.sections.info}
      basePath="/admin/info"
      items={items}
    />
  );
}
