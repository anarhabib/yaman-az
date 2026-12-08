'use client';

import type { FormEvent } from 'react';

import { type RemovableTable, removeRow } from '../actions/remove';

type DeleteButtonProps = { table: RemovableTable; id: string };

export function DeleteButton({ table, id }: DeleteButtonProps) {
  function confirmFirst(event: FormEvent) {
    if (!window.confirm('Silinsin? Bu geri qaytarılmır.')) {
      event.preventDefault();
    }
  }

  return (
    <form action={removeRow.bind(null, table, id)} onSubmit={confirmFirst}>
      <button className="button-secondary">Sil</button>
    </form>
  );
}
