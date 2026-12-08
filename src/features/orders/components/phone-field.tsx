'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';

export function PhoneField({ defaultValue }: { defaultValue?: string }) {
  const translate = useTranslations('form');

  return (
    <Labelled label={translate('phone')}>
      <Input
        type="tel"
        name="phone"
        autoComplete="tel"
        maxLength={20}
        placeholder="+994 50 123 45 67"
        defaultValue={defaultValue}
      />
    </Labelled>
  );
}
