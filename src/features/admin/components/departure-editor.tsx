'use client';

import { Plus } from 'lucide-react';
import { ViewTransition } from 'react';

import { Button } from '@/components/ui/button';

import { DepartureRow, type DepartureValue } from './departure-row';
import { useDepartureRows } from './use-departure-rows';

export function DepartureEditor({ initial }: { initial: DepartureValue[] }) {
  const { rows, add, remove } = useDepartureRows(initial);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-xl font-semibold">
        Tarixlər və qiymətlər
      </legend>
      {rows.map((row) => (
        <ViewTransition key={row.key}>
          <div>
            <DepartureRow value={row} onRemove={() => remove(row.key)} />
          </div>
        </ViewTransition>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={add}
        className="self-start"
      >
        <Plus />
        Tarix əlavə et
      </Button>
    </fieldset>
  );
}
