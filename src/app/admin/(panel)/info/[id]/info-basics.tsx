import { useAdminText } from '@/features/admin/admin-text';
import { StatusField, TextField } from '@/features/admin/components/inputs';

type InfoBasicsProps = {
  page: { slug: string; sort_order: number; status: string } | null;
};

export function InfoBasics({ page }: InfoBasicsProps) {
  const adminText = useAdminText();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <TextField
        label={adminText.fields.slug}
        name="slug"
        defaultValue={page?.slug}
      />
      <TextField
        label={adminText.info.sortOrder}
        type="number"
        name="sortOrder"
        defaultValue={page?.sort_order ?? 0}
      />
      <StatusField value={page?.status} />
    </div>
  );
}
