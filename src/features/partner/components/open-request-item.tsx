'use client';

import { useTransition } from 'react';
import { toast } from 'sonner';

import { useTimeLeft } from '@/components/common/use-time-left';
import { Button } from '@/components/ui/button';

import { cancelRequest } from '../actions/request';
import type { OpenRequest } from '../open-requests';
import { partnerText } from '../partner-text';
import { ConfirmForm } from './confirm-form';

const text = partnerText.open;

function CancelButton({ requestId }: { requestId: string }) {
  const [isPending, startTransition] = useTransition();

  function cancel() {
    startTransition(async () => {
      if (await cancelRequest(requestId)) toast.success(text.cancelled);
    });
  }

  return (
    <Button variant="outline" disabled={isPending} onClick={cancel}>
      {text.cancel}
    </Button>
  );
}

export function OpenRequestItem({ request }: { request: OpenRequest }) {
  const timeLeft = useTimeLeft(request.expiresAt);

  return (
    <li className="bg-muted flex flex-col gap-3 rounded-2xl p-4">
      <p className="text-lg font-semibold">
        {text.request
          .replace('{customer}', request.customerName)
          .replace('{amount}', request.amountText)}
      </p>
      <p className="text-muted-foreground text-sm">
        {request.isCodeShown ? text.shown : text.waiting}{' '}
        {timeLeft && text.timeLeft.replace('{time}', timeLeft)}
      </p>
      <ConfirmForm request={request} />
      <CancelButton requestId={request.id} />
    </li>
  );
}
