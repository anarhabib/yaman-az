'use client';

import { LoaderCircle } from 'lucide-react';
import { type FormEvent, useState, useTransition } from 'react';
import { toast } from 'sonner';

import { Labelled } from '@/components/common/labelled';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { createRequest } from '../actions/request';
import { usePartnerText } from '../partner-text';
import type { RequestError } from '../request-messages';
import type { FoundCustomer } from './customer-lookup';

function useRequestForm(customer: FoundCustomer, onDone: () => void) {
  const text = usePartnerText().request;

  // One key for this form: sending it twice makes one request.
  const [requestKey] = useState(() => crypto.randomUUID());
  const [error, setError] = useState<RequestError | ''>('');
  const [isPending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = String(new FormData(event.currentTarget).get('amount'));
    startTransition(async () => {
      const failure = await createRequest(customer.token, amount, requestKey);
      setError(failure);
      if (failure) return;

      toast.success(text.created);
      onDone();
    });
  }

  return { error, isPending, submit };
}

function CustomerFacts({ customer }: { customer: FoundCustomer }) {
  const text = usePartnerText().request;

  return (
    <div>
      <p className="text-lg font-semibold">
        {text.customer.replace('{name}', customer.name)}
      </p>
      <p className="text-muted-foreground">
        {text.available.replace('{amount}', customer.availableText)}
      </p>
    </div>
  );
}

// The text keyboard is on purpose: the number keypad of some phones has only
// a comma, and "120.50" must be typeable too.
function AmountField() {
  const text = usePartnerText().request;

  return (
    <Labelled label={text.amount}>
      <Input
        name="amount"
        inputMode="text"
        placeholder={text.amountExample}
        required
        autoComplete="off"
      />
    </Labelled>
  );
}

type AmountFormProps = { customer: FoundCustomer; onDone: () => void };

export function AmountForm({ customer, onDone }: AmountFormProps) {
  const text = usePartnerText().request;
  const partnerText = usePartnerText();
  const { error, isPending, submit } = useRequestForm(customer, onDone);

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <CustomerFacts customer={customer} />
      <AmountField />
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {text.errors[error]}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button disabled={isPending}>
          {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
          {isPending ? partnerText.common.wait : text.submit}
        </Button>
        <Button type="button" variant="outline" onClick={onDone}>
          {text.another}
        </Button>
      </div>
    </form>
  );
}
