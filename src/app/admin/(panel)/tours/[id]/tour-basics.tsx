import { useAdminText } from '@/features/admin/admin-text';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { StatusField, TextField } from '@/features/admin/components/inputs';

import { CountryField } from './country-field';
import { HotelFields } from './hotel-fields';
import type { TourFormData } from './load-tour';

export function TourBasics({ tour, countries }: TourFormData) {
  const adminText = useAdminText();

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <CountryField value={tour?.country_code} countries={countries} />
      <TextField
        label={adminText.fields.slug}
        hint={adminText.tour.slugHint}
        name="slug"
        defaultValue={tour?.slug}
      />
      <HotelFields name={tour?.hotel_name} stars={tour?.hotel_stars} />
      <StatusField value={tour?.status} />
      <Label className="min-h-11 gap-3 self-end">
        <Checkbox
          name="isFeatured"
          defaultChecked={tour?.is_featured}
          className="bg-card size-5"
        />
        {adminText.tour.featured}
      </Label>
    </div>
  );
}
