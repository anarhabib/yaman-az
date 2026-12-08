import { StatusField, TextField } from '@/features/admin/components/inputs';

import { CountryField } from './country-field';
import { HotelFields } from './hotel-fields';
import type { TourFormData } from './load-tour';

export function TourBasics({ tour, countries }: TourFormData) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <CountryField value={tour?.country_code} countries={countries} />
      <TextField
        label="Ünvan (slug), boş qalsa başlıqdan yaranır"
        name="slug"
        defaultValue={tour?.slug}
      />
      <HotelFields name={tour?.hotel_name} stars={tour?.hotel_stars} />
      <StatusField value={tour?.status} />
      <label className="flex min-h-12 items-center gap-2 self-end font-semibold">
        <input
          type="checkbox"
          name="isFeatured"
          defaultChecked={tour?.is_featured}
          className="size-5"
        />
        Ana səhifədə seçilmiş tur
      </label>
    </div>
  );
}
