'use client';

import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

import { renewQr } from '../actions/qr';

export function RenewQrButton() {
  const translate = useTranslations('bonus.qr');
  const [isFailed, setIsFailed] = useState(false);
  const [isPending, startTransition] = useTransition();

  function renew() {
    startTransition(async () => {
      const isDone = await renewQr();
      setIsFailed(!isDone);
      if (isDone) toast.success(translate('renewed'));
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <Button variant="outline" disabled={isPending} onClick={renew}>
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {translate(isPending ? 'wait' : 'renew')}
      </Button>
      {isFailed && (
        <p role="alert" className="text-destructive text-sm">
          {translate('failed')}
        </p>
      )}
    </div>
  );
}
