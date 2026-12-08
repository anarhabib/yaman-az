'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';

import { PersonsField } from './persons-field';

export function InquiryFields({ dates }: { dates: string[] }) {
  const translate = useTranslations('form');

  return (
    <>
      <Labelled label={translate('name')}>
        <Input name="name" required autoComplete="name" maxLength={80} />
      </Labelled>
      <Labelled label={translate('date')}>
        <NativeSelect name="date">
          {dates.map((date) => (
            <NativeSelectOption key={date}>{date}</NativeSelectOption>
          ))}
        </NativeSelect>
      </Labelled>
      <PersonsField />
    </>
  );
}
