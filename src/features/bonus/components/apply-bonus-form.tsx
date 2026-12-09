'use client';

import { LoaderCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { type FormEvent, useState, useTransition } from 'react';
import { toast } from 'sonner';

import { Labelled } from '@/components/common/labelled';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { type ApplyBonusError, applyBonus } from '../actions/apply-bonus';
import { formatBonus } from '../format-bonus';

function useApplyBonus(orderId: string) {
  const translate = useTranslations('bonus.apply');
  const [error, setError] = useState<ApplyBonusError | ''>('');
  const [isPending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = new FormData(event.currentTarget).get('amount');

    startTransition(async () => {
      const result = await applyBonus(orderId, String(amount));
      setError(result);
      if (!result) toast.success(translate('done'));
    });
  }

  return { error, isPending, submit };
}

type ApplyBonusFormProps = { orderId: string; max: number };

function AmountField({ orderId, max }: ApplyBonusFormProps) {
  const locale = useLocale();
  const translate = useTranslations('bonus.apply');

  return (
    <>
      <Labelled label={translate('label')}>
        <Input
          name="amount"
          type="number"
          inputMode="decimal"
          min="0.01"
          max={max}
          step="0.01"
          required
          defaultValue={max}
          aria-describedby={`${orderId}-hint`}
        />
      </Labelled>
      <p id={`${orderId}-hint`} className="text-muted-foreground text-sm">
        {translate('hint', { max: formatBonus(max, locale) })}
      </p>
    </>
  );
}

export function ApplyBonusForm({ orderId, max }: ApplyBonusFormProps) {
  const translate = useTranslations('bonus.apply');
  const { error, isPending, submit } = useApplyBonus(orderId);

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <AmountField orderId={orderId} max={max} />
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {translate(`errors.${error}`)}
        </p>
      )}
      <Button disabled={isPending} className="self-start">
        {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
        {translate(isPending ? 'wait' : 'submit')}
      </Button>
    </form>
  );
}
