'use client';

import {
  type FormEvent,
  type ReactNode,
  startTransition,
  useActionState,
} from 'react';
import { LoaderCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { useAdminText } from '../admin-text';
import type { FormState } from '../actions/save';
import { FormErrors } from './form-errors';

type EditFormProps = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  submitLabel?: string;
  children?: ReactNode;
};

export function EditForm({ action, submitLabel, children }: EditFormProps) {
  const adminText = useAdminText();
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
      <FormErrors errors={state.errors} />
      <Button disabled={isPending} size="lg" className="self-start">
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {isPending
          ? adminText.common.wait
          : (submitLabel ?? adminText.common.save)}
      </Button>
    </form>
  );
}
