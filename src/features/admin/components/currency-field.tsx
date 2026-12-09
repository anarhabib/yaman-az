'use client';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { currencies } from '@/types/tour';

import { useAdminText } from '../admin-text';

export function CurrencyField({ value }: { value?: string }) {
  const adminText = useAdminText();

  return (
    <Labelled label={adminText.departures.currency}>
      <NativeSelect name="departureCurrency" defaultValue={value}>
        {currencies.map((currency) => (
          <NativeSelectOption key={currency}>{currency}</NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
