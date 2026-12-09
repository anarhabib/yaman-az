import { getAdminText } from '@/features/admin/admin-text.server';
import { requireStaff } from '@/features/admin/auth';
import { ContentList } from '@/features/admin/components/content-list';
import { getBakuToday } from '@/utils/baku-date';

export default async function AdminToursPage() {
  const adminText = await getAdminText();
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from('tours')
    .select(
      'id, slug, status, tour_translations (locale, title), tour_departures (start_date)',
    )
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);

  const today = getBakuToday();
  const items = data.map((tour) => ({
    id: tour.id,
    status: tour.status,
    title:
      tour.tour_translations.find((text) => text.locale === 'az')?.title ??
      tour.slug,
    note: tour.tour_departures.some((item) => item.start_date >= today)
      ? undefined
      : adminText.tour.hidden,
  }));

  return (
    <ContentList
      heading={adminText.sections.tours}
      basePath="/admin/tours"
      items={items}
    />
  );
}
