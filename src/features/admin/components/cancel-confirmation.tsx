'use client';

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

import { adminText } from '../admin-text';

export function CancelConfirmation({ onConfirm }: { onConfirm: () => void }) {
  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>{adminText.orders.cancelTitle}</AlertDialogTitle>
        <AlertDialogDescription>
          {adminText.orders.cancelText}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>{adminText.orders.keep}</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={onConfirm}>
          {adminText.orders.cancel}
        </AlertDialogAction>
      </AlertDialogFooter>
    </>
  );
}
