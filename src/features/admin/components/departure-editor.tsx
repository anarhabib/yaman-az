'use client';

import { useState } from 'react';

import { DepartureRow, type DepartureValue } from './departure-row';

type Row = DepartureValue & { key: string };

function newRow(): Row {
  return { key: crypto.randomUUID(), currency: 'AZN' };
}

export function DepartureEditor({ initial }: { initial: DepartureValue[] }) {
  const [rows, setRows] = useState<Row[]>(() =>
    initial.map((value, index) => ({ ...value, key: value.id ?? `${index}` })),
  );
  const remove = (key: string) =>
    setRows((current) => current.filter((row) => row.key !== key));

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-xl font-bold">Tarixlər və qiymətlər</legend>
      {rows.map((row) => (
        <DepartureRow
          key={row.key}
          value={row}
          onRemove={() => remove(row.key)}
        />
      ))}
      <button
        type="button"
        onClick={() => setRows((current) => [...current, newRow()])}
        className="button-secondary self-start"
      >
        Tarix əlavə et
      </button>
    </fieldset>
  );
}
