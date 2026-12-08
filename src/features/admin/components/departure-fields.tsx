'use client';

import { CurrencyField } from './currency-field';
import { TextField } from './inputs';

export type DepartureValue = {
  id?: string;
  start_date?: string;
  end_date?: string;
  price?: number;
  currency?: string;
};

const dateFields = [
  { name: 'departureStart', label: 'Başlama', key: 'start_date' },
  { name: 'departureEnd', label: 'Bitmə', key: 'end_date' },
] as const;

export function DepartureFields({ value }: { value: DepartureValue }) {
  return (
    <>
      <input type="hidden" name="departureId" value={value.id ?? ''} />
      {dateFields.map(({ name, label, key }) => (
        <TextField
          key={name}
          label={label}
          type="date"
          name={name}
          required
          defaultValue={value[key]}
        />
      ))}
      <TextField
        label="Qiymət"
        type="number"
        name="departurePrice"
        min="0.01"
        step="0.01"
        required
        defaultValue={value.price}
      />
      <CurrencyField value={value.currency} />
    </>
  );
}
