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

type RowProps = { value: DepartureValue; onRemove: () => void };

const dateFields = [
  { name: 'departureStart', label: 'Başlama', key: 'start_date' },
  { name: 'departureEnd', label: 'Bitmə', key: 'end_date' },
] as const;

export function DepartureRow({ value, onRemove }: RowProps) {
  return (
    <div className="border-line grid items-end gap-3 rounded-xl border p-3 sm:grid-cols-5">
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
      <button type="button" onClick={onRemove} className="button-secondary">
        Sil
      </button>
    </div>
  );
}
