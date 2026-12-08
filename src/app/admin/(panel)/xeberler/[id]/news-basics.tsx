import { StatusField, TextField } from '@/features/admin/components/inputs';
import { getBakuToday } from '@/utils/baku-date';

type NewsBasicsProps = {
  item: { slug: string; published_at: string; status: string } | null;
};

export function NewsBasics({ item }: NewsBasicsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <TextField label="Ünvan (slug)" name="slug" defaultValue={item?.slug} />
      <TextField
        label="Dərc tarixi"
        type="date"
        name="publishedAt"
        required
        defaultValue={item?.published_at ?? getBakuToday()}
      />
      <StatusField value={item?.status} />
    </div>
  );
}
