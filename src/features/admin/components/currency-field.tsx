'use client';

import { Labelled } from '@/components/ui/labelled';
import { currencies } from '@/types/tour';

export function CurrencyField({ value }: { value?: string }) {
  return (
    <Labelled label="Valyuta">
      <select name="departureCurrency" defaultValue={value} className="field">
        {currencies.map((currency) => (
          <option key={currency}>{currency}</option>
        ))}
      </select>
    </Labelled>
  );
}
