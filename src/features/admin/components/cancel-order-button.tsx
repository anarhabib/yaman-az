'use client';

import { startTransition, useActionState } from 'react';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

import { useAdminText } from '../admin-text';
import { cancelOrder } from '../actions/order-status';
import { CancelConfirmation } from './cancel-confirmation';
import { FormErrors } from './form-errors';

export function CancelOrderButton({ orderId }: { orderId: string }) {
  const adminText = useAdminText();
  const [error, cancel, isPending] = useActionState(
    () => cancelOrder(orderId),
    '',
  );
  const confirm = () => startTransition(cancel);

  return (
    <AlertDialog>
      {error && <FormErrors errors={[error]} />}
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={isPending}>
          {adminText.orders.cancel}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <CancelConfirmation onConfirm={confirm} />
      </AlertDialogContent>
    </AlertDialog>
  );
}
