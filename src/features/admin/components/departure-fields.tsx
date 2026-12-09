'use client';

import { useAdminText } from '../admin-text';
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
  { name: 'departureStart', label: 'start', key: 'start_date' },
  { name: 'departureEnd', label: 'end', key: 'end_date' },
] as const;

export function DepartureFields({ value }: { value: DepartureValue }) {
  const adminText = useAdminText();

  return (
    <>
      <input type="hidden" name="departureId" value={value.id ?? ''} />
      {dateFields.map(({ name, label, key }) => (
        <TextField
          key={name}
          label={adminText.departures[label]}
          type="date"
          name={name}
          required
          defaultValue={value[key]}
        />
      ))}
      <TextField
        label={adminText.departures.price}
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
