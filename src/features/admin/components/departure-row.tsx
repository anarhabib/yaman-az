'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import { adminText } from '../admin-text';
import { DepartureFields, type DepartureValue } from './departure-fields';

export type { DepartureValue };

type RowProps = { value: DepartureValue; onRemove: () => void };

export function DepartureRow({ value, onRemove }: RowProps) {
  return (
    <Card size="sm">
      <CardContent className="grid items-end gap-3 sm:grid-cols-5">
        <DepartureFields value={value} />
        <Button type="button" variant="outline" onClick={onRemove}>
          {adminText.common.delete}
        </Button>
      </CardContent>
    </Card>
  );
}
