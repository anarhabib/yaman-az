'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { locales } from '@/types/tour';

export function LocaleField({ value }: { value: string }) {
  const translate = useTranslations('account');

  return (
    <Labelled label={translate('fields.locale')}>
      <NativeSelect name="locale" defaultValue={value}>
        {locales.map((locale) => (
          <NativeSelectOption key={locale} value={locale}>
            {translate(`languages.${locale}`)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
