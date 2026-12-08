'use client';

import { type FormEvent, startTransition, useActionState, useRef } from 'react';

import { createOrder } from '../actions/create-order';
import { useOrderToast } from './use-order-toast';

export function useOrderSubmit() {
  const [state, send, isPending] = useActionState(createOrder, { errors: [] });
  const formRef = useRef<HTMLFormElement>(null);
  // Unchanged content keeps its key, so a retry cannot book twice.
  const requestKey = useRef<string>(undefined);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    requestKey.current ??= crypto.randomUUID();
    data.set('idempotencyKey', requestKey.current);
    startTransition(() => send(data));
  }

  function forgetKey() {
    requestKey.current = undefined;
  }

  useOrderToast(state.sent, () => {
    formRef.current?.reset();
    forgetKey();
  });

  // The action attribute keeps contact details out of the URL before hydration.
  const formProps = { action: send, onSubmit: submit, onChange: forgetKey };

  return { state, isPending, formRef, formProps };
}
