'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { type Locale, locales } from '@/types/tour';

// Every language is named in itself.
const names: Record<Locale, string> = {
  az: 'Azərbaycan dili',
  ru: 'Русский',
  en: 'English',
};

export function LocaleField({ value }: { value: string }) {
  const translate = useTranslations('account.fields');

  return (
    <Labelled label={translate('locale')}>
      <NativeSelect name="locale" defaultValue={value}>
        {locales.map((locale) => (
          <NativeSelectOption key={locale} value={locale}>
            {names[locale]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
