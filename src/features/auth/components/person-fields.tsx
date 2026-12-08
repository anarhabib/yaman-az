'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';

import { nameLength } from '../account-form';

type PersonFieldsProps = { fullName?: string; phone?: string };

export function PersonFields({ fullName, phone }: PersonFieldsProps) {
  const translate = useTranslations('account.fields');

  return (
    <>
      <Labelled label={translate('fullName')}>
        <Input
          name="fullName"
          required
          autoComplete="name"
          minLength={nameLength.min}
          maxLength={nameLength.max}
          defaultValue={fullName}
        />
      </Labelled>
      <Labelled label={translate('phone')}>
        <Input
          type="tel"
          name="phone"
          autoComplete="tel"
          maxLength={20}
          placeholder="+994 50 123 45 67"
          defaultValue={phone}
        />
      </Labelled>
    </>
  );
}
