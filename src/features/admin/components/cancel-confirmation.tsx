'use client';

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

import { useAdminText } from '../admin-text';

export function CancelConfirmation({ onConfirm }: { onConfirm: () => void }) {
  const adminText = useAdminText();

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
