'use client';

import { LoaderCircle } from 'lucide-react';
import { type FormEvent, useState, useTransition } from 'react';

import { Labelled } from '@/components/common/labelled';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { lookupCustomer } from '../actions/request';
import { partnerText } from '../partner-text';
import type { LookupError } from '../request-messages';
import { QrScanner } from './qr-scanner';

const text = partnerText.scan;

export type FoundCustomer = {
  token: string;
  name: string;
  availableText: string;
};

function useLookup(onFound: (customer: FoundCustomer) => void) {
  const [token, setToken] = useState('');
  const [error, setError] = useState<LookupError | ''>('');
  const [isPending, startTransition] = useTransition();

  function find(code: string) {
    const clean = code.trim().toLowerCase();
    setToken(clean);
    startTransition(async () => {
      const result = await lookupCustomer(clean);
      if ('error' in result) return setError(result.error);

      setError('');
      const { customerName: name, availableText } = result;
      onFound({ token: clean, name, availableText });
    });
  }

  return { token, setToken, error, isPending, find };
}

type TokenFormProps = ReturnType<typeof useLookup>;

function TokenInput({
  token,
  setToken,
}: Pick<TokenFormProps, 'token' | 'setToken'>) {
  return (
    <Labelled label={text.manual}>
      <Input
        value={token}
        onChange={(event) => setToken(event.target.value)}
        autoComplete="off"
        spellCheck={false}
        className="font-mono"
      />
    </Labelled>
  );
}

// For a browser that cannot read the code itself.
function TokenForm({
  token,
  setToken,
  error,
  isPending,
  find,
}: TokenFormProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    find(token);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <TokenInput token={token} setToken={setToken} />
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {text[error]}
        </p>
      )}
      <Button disabled={isPending} className="self-start">
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {isPending ? partnerText.common.wait : text.find}
      </Button>
    </form>
  );
}

// The customer shows the QR code; the camera reads it, or the worker types
// its text. The code only finds the customer: it spends nothing.
export function CustomerLookup({
  onFound,
}: {
  onFound: (customer: FoundCustomer) => void;
}) {
  const lookup = useLookup(onFound);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground">{text.text}</p>
      <QrScanner onScan={lookup.find} />
      <TokenForm {...lookup} />
    </div>
  );
}
