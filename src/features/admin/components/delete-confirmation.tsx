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

export function DeleteConfirmation({ onConfirm }: { onConfirm: () => void }) {
  const adminText = useAdminText();

  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>{adminText.confirmDelete.title}</AlertDialogTitle>
        <AlertDialogDescription>
          {adminText.confirmDelete.text}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>{adminText.confirmDelete.cancel}</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={onConfirm}>
          {adminText.common.delete}
        </AlertDialogAction>
      </AlertDialogFooter>
    </>
  );
}
