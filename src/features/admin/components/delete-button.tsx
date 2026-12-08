'use client';

import { Trash2 } from 'lucide-react';
import { useTransition } from 'react';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

import { adminText } from '../admin-text';
import { type RemovableTable, removeRow } from '../actions/remove';
import { DeleteConfirmation } from './delete-confirmation';

type DeleteButtonProps = { table: RemovableTable; id: string };

export function DeleteButton({ table, id }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition();
  const remove = () => startTransition(() => removeRow(table, id));

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={isPending}>
          <Trash2 />
          {adminText.common.delete}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <DeleteConfirmation onConfirm={remove} />
      </AlertDialogContent>
    </AlertDialog>
  );
}
