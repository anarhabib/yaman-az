'use client';

import { startTransition, useActionState } from 'react';

import { Button } from '@/components/ui/button';
import { removePartnerWorker } from '@/features/admin/actions/partners';
import { useAdminText } from '@/features/admin/admin-text';
import { FormErrors } from '@/features/admin/components/form-errors';

type RemoveWorkerButtonProps = {
  partnerId: string;
  workerId: string;
  email: string;
};

export function RemoveWorkerButton(props: RemoveWorkerButtonProps) {
  const adminText = useAdminText();
  const [error, remove, isPending] = useActionState(
    () => removePartnerWorker(props.partnerId, props.workerId),
    '',
  );
  const label = adminText.partners.workers.remove;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        disabled={isPending}
        aria-label={`${label}: ${props.email}`}
        onClick={() => startTransition(remove)}
      >
        {isPending ? adminText.common.wait : label}
      </Button>
      {error && <FormErrors errors={[error]} />}
    </div>
  );
}
