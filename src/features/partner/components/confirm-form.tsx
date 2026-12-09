'use client';

import { LoaderCircle } from 'lucide-react';
import { type FormEvent, useState, useTransition } from 'react';
import { toast } from 'sonner';

import { Labelled } from '@/components/common/labelled';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { confirmCode } from '../actions/request';
import type { OpenRequest } from '../open-requests';
import { type PartnerText, usePartnerText } from '../partner-text';

const endedKeys = ['locked', 'expired', 'closed', 'notEnough'];
const longToast = { duration: 8000 };

function describeOutcome(
  outcomes: PartnerText['outcome'],
  key: keyof PartnerText['outcome'],
  values: Record<string, string | number>,
) {
  return Object.entries(values).reduce(
    (message, [name, value]) => message.replace(`{${name}}`, String(value)),
    outcomes[key],
  );
}

function useCodeSubmit(request: OpenRequest) {
  const partnerText = usePartnerText();
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const code = String(new FormData(form).get('code')).trim();
    startTransition(async () => {
      const { key, triesLeft } = await confirmCode(request.id, code);
      const result = describeOutcome(partnerText.outcome, key, {
        count: triesLeft,
        amount: request.amountText,
      });
      if (key === 'confirmed') return void toast.success(result);
      // The request leaves the list, and its message with it: a toast stays.
      if (endedKeys.includes(key)) return void toast(result, longToast);

      setMessage(result);
      form.reset();
    });
  }

  return { message, isPending, submit };
}

// The customer says the code aloud and the worker types it here. A wrong
// code is counted by the database, and five stop the request.
export function ConfirmForm({ request }: { request: OpenRequest }) {
  const partnerText = usePartnerText();
  const text = partnerText.open;
  const { message, isPending, submit } = useCodeSubmit(request);

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <Labelled label={text.code}>
        <Input
          name="code"
          inputMode="numeric"
          pattern="[0-9]{6}"
          maxLength={6}
          required
          autoComplete="off"
          className="text-2xl tracking-[0.3em]"
        />
      </Labelled>
      {message && (
        <p role="alert" className="text-destructive text-sm">
          {message}
        </p>
      )}
      <Button disabled={isPending} className="self-start">
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {isPending ? partnerText.common.wait : text.confirm}
      </Button>
    </form>
  );
}
