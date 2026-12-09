'use client';

import { Trash2 } from 'lucide-react';
import { startTransition, useActionState } from 'react';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

import { useAdminText } from '../admin-text';
import { type RemovableTable, removeRow } from '../actions/remove';
import { DeleteConfirmation } from './delete-confirmation';
import { FormErrors } from './form-errors';

type DeleteButtonProps = { table: RemovableTable; id: string };

export function DeleteButton({ table, id }: DeleteButtonProps) {
  const adminText = useAdminText();
  const [error, remove, isPending] = useActionState(
    () => removeRow(table, id),
    '',
  );
  const confirm = () => startTransition(remove);

  return (
    <AlertDialog>
      {error && <FormErrors errors={[error]} />}
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={isPending}>
          <Trash2 />
          {adminText.common.delete}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <DeleteConfirmation onConfirm={confirm} />
      </AlertDialogContent>
    </AlertDialog>
  );
}
