'use client';

import { startTransition, useActionState } from 'react';

import { Button } from '@/components/ui/button';
import { useAdminText } from '@/features/admin/admin-text';
import { setCustomerActive } from '@/features/admin/actions/customer-active';
import { FormErrors } from '@/features/admin/components/form-errors';

type ActiveFormProps = { userId: string; isActive: boolean; name: string };

export function ActiveForm({ userId, isActive, name }: ActiveFormProps) {
  const adminText = useAdminText();
  const [error, save, isPending] = useActionState(
    () => setCustomerActive(userId, !isActive),
    '',
  );
  const label = isActive
    ? adminText.customers.deactivate
    : adminText.customers.activate;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        disabled={isPending}
        aria-label={`${label}: ${name}`}
        onClick={() => startTransition(save)}
      >
        {isPending ? adminText.common.wait : label}
      </Button>
      {error && <FormErrors errors={[error]} />}
    </div>
  );
}
