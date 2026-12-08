import { startTransition, useState } from 'react';

import type { DepartureValue } from './departure-row';

type Row = DepartureValue & { key: string };

function newRow(): Row {
  return { key: crypto.randomUUID(), currency: 'AZN' };
}

export function useDepartureRows(initial: DepartureValue[]) {
  const [rows, setRows] = useState<Row[]>(() =>
    initial.map((value, index) => ({ ...value, key: value.id ?? `${index}` })),
  );

  // Inside a transition, so rows fade and slide instead of jumping.
  const change = (update: (current: Row[]) => Row[]) =>
    startTransition(() => setRows(update));
  const add = () => change((current) => [...current, newRow()]);
  const remove = (key: string) =>
    change((current) => current.filter((row) => row.key !== key));

  return { rows, add, remove };
}
