'use client';

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export function DeleteConfirmation({ onConfirm }: { onConfirm: () => void }) {
  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>Silinsin?</AlertDialogTitle>
        <AlertDialogDescription>Bu geri qaytarılmır.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Ləğv et</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={onConfirm}>
          Sil
        </AlertDialogAction>
      </AlertDialogFooter>
    </>
  );
}
