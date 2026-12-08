'use client';

import { Labelled } from '@/components/common/labelled';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { currencies } from '@/types/tour';

export function CurrencyField({ value }: { value?: string }) {
  return (
    <Labelled label="Valyuta">
      <NativeSelect name="departureCurrency" defaultValue={value}>
        {currencies.map((currency) => (
          <NativeSelectOption key={currency}>{currency}</NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}
