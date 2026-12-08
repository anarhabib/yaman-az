'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

import { PersonsField } from './persons-field';

export function InquiryFields({ dates }: { dates: string[] }) {
  const translate = useTranslations('form');

  return (
    <>
      <Labelled label={translate('name')}>
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={80}
          className="field"
        />
      </Labelled>
      <Labelled label={translate('date')}>
        <select name="date" className="field">
          {dates.map((date) => (
            <option key={date}>{date}</option>
          ))}
        </select>
      </Labelled>
      <PersonsField />
    </>
  );
}
