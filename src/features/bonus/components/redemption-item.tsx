'use client';

import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';

import { Button } from '@/components/ui/button';

import { type CodeError, revealRedemptionCode } from '../actions/redemption';
import type { PendingRedemption } from '../redemption-repository';
import { useTimeLeft } from '@/components/common/use-time-left';

type ShownCodeProps = { code: string };

// Large and spaced, so that it is easy to read aloud.
function ShownCode({ code }: ShownCodeProps) {
  const translate = useTranslations('bonus.redemption');

  return (
    <div className="bg-background flex flex-col gap-1 rounded-xl p-4">
      <p className="text-muted-foreground text-sm">{translate('codeLabel')}</p>
      <p
        aria-label={code.split('').join(' ')}
        className="text-4xl font-semibold tracking-[0.3em]"
      >
        {code}
      </p>
      <p className="text-muted-foreground text-sm">{translate('codeText')}</p>
    </div>
  );
}

function ShowCodeButton({ request }: { request: PendingRedemption }) {
  const translate = useTranslations('bonus.redemption');
  const [code, setCode] = useState('');
  const [error, setError] = useState<CodeError | ''>('');
  const [isPending, startTransition] = useTransition();

  function show() {
    startTransition(async () => {
      const result = await revealRedemptionCode(request.id);
      if ('code' in result) setCode(result.code);
      else setError(result.error);
    });
  }

  if (code) return <ShownCode code={code} />;
  if (request.isCodeShown && !error) {
    return <p className="text-muted-foreground">{translate('codeShown')}</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      <Button className="self-start" disabled={isPending} onClick={show}>
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {translate(isPending ? 'wait' : 'show')}
      </Button>
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {translate(`errors.${error}`)}
        </p>
      )}
    </div>
  );
}

export function RedemptionItem({ request }: { request: PendingRedemption }) {
  const translate = useTranslations('bonus.redemption');
  const timeLeft = useTimeLeft(request.expiresAt);

  return (
    <li className="bg-muted flex flex-col gap-3 rounded-2xl p-4">
      <p className="text-lg font-semibold">
        {translate('request', {
          partner: request.partnerName,
          amount: request.amountText,
        })}
      </p>
      <p className="text-muted-foreground text-sm">
        {timeLeft && translate('timeLeft', { time: timeLeft })}
      </p>
      <ShowCodeButton request={request} />
    </li>
  );
}
