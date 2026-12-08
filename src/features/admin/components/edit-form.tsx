'use client';

import {
  type FormEvent,
  type ReactNode,
  startTransition,
  useActionState,
} from 'react';

import type { FormState } from '../actions/save';

type EditFormProps = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  submitLabel?: string;
  children: ReactNode;
};

export function EditForm({ action, submitLabel, children }: EditFormProps) {
  const [state, send, isPending] = useActionState(action, { errors: [] });

  // Submitting by hand keeps what was typed when the server reports an error.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.querySelector('[data-uploading="true"]')) return;

    const data = new FormData(form);
    startTransition(() => send(data));
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      {children}
      <ul role="alert" className="text-accent-dark font-semibold">
        {state.errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
      <button disabled={isPending} className="button-primary self-start">
        {isPending ? 'Gözləyin…' : (submitLabel ?? 'Yadda saxla')}
      </button>
    </form>
  );
}
