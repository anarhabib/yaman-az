'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';

import { personsRange } from '../order-request';

export type DepartureOption = { id: string; label: string };

export function TripFields({ departures }: { departures: DepartureOption[] }) {
  const translate = useTranslations('form');

  return (
    <>
      <Labelled label={translate('date')}>
        <NativeSelect name="departureId">
          {departures.map(({ id, label }) => (
            <NativeSelectOption key={id} value={id}>
              {label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Labelled>
      <Labelled label={translate('persons')}>
        <Input
          name="persons"
          type="number"
          min={personsRange.min}
          max={personsRange.max}
          defaultValue="2"
          required
        />
      </Labelled>
    </>
  );
}
