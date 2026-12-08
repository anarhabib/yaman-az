'use client';

import {
  type FormEvent,
  type ReactNode,
  startTransition,
  useActionState,
} from 'react';
import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';

import type { AccountAction } from '../form-state';
import { FormMessages } from './form-messages';
import { useSavedToast } from './use-saved-toast';

type AccountFormProps = {
  action: AccountAction;
  submitLabel: string;
  keepAfterSuccess?: boolean;
  children?: ReactNode;
};

export function AccountForm(props: AccountFormProps) {
  const translate = useTranslations('account');
  const [state, send, isPending] = useActionState(props.action, { errors: [] });

  useSavedToast(state, props.keepAfterSuccess);

  // Submitting by hand keeps what was typed when the server reports an error.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => send(data));
  }

  if (state.notice && !props.keepAfterSuccess) {
    return <FormMessages {...state} />;
  }

  // The action attribute keeps passwords out of the URL before hydration.
  return (
    <form action={send} onSubmit={submit} className="flex flex-col gap-5">
      {props.children}
      <FormMessages errors={state.errors} />
      <Button disabled={isPending} size="lg" className="self-start">
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {isPending ? translate('actions.wait') : props.submitLabel}
      </Button>
    </form>
  );
}
