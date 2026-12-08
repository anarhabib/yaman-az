import { useLocale, useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { getCountryName } from '@/utils/country-name';

type CountryFilterProps = { value?: string; countries: string[] };

export function CountryFilter({ value, countries }: CountryFilterProps) {
  const translate = useTranslations('search');
  const locale = useLocale();

  return (
    <Labelled label={translate('country')}>
      <NativeSelect name="country" defaultValue={value}>
        <NativeSelectOption value="">
          {translate('anyCountry')}
        </NativeSelectOption>
        {countries.map((country) => (
          <NativeSelectOption key={country} value={country}>
            {getCountryName(country, locale)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
