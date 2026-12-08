import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { regions } from '@/types/tour';

export function RegionFilter({ value }: { value?: string }) {
  const translate = useTranslations();

  return (
    <Labelled label={translate('search.region')}>
      <NativeSelect name="region" defaultValue={value}>
        <NativeSelectOption value="">
          {translate('search.anyRegion')}
        </NativeSelectOption>
        {regions.map((region) => (
          <NativeSelectOption key={region} value={region}>
            {translate(`regions.${region}`)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
