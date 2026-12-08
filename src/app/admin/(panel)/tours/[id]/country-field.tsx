import { adminText } from '@/features/admin/admin-text';
import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { getCountryName } from '@/utils/country-name';

type CountryFieldProps = { value?: string; countries: { code: string }[] };

export function CountryField({ value, countries }: CountryFieldProps) {
  return (
    <Labelled label={adminText.tour.country}>
      <NativeSelect name="countryCode" defaultValue={value ?? 'AZ'}>
        {countries.map(({ code }) => (
          <NativeSelectOption key={code} value={code}>
            {getCountryName(code, 'az')}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
