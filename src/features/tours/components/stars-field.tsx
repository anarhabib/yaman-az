import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';

export function StarsField({ value }: { value?: number }) {
  const translate = useTranslations('search');

  return (
    <Labelled label={translate('stars')}>
      <NativeSelect name="stars" defaultValue={value}>
        <NativeSelectOption value="">
          {translate('anyStars')}
        </NativeSelectOption>
        {[3, 4, 5].map((stars) => (
          <NativeSelectOption key={stars} value={stars}>
            {stars}★
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
