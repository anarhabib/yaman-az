'use client';

import { useState } from 'react';

import { type AdjustState, adjustBonus } from '@/features/admin/actions/bonus';
import { useAdminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextArea, TextField } from '@/features/admin/components/inputs';

// The request key is made again after every saved correction. The database
// ignores a key it has seen, so a reused key would change nothing.
function useAdjustment(customerId: string, firstRequestKey: string) {
  const [requestKey, setRequestKey] = useState(firstRequestKey);
  const [isSaved, setIsSaved] = useState(false);

  async function submit(state: AdjustState, form: FormData) {
    setIsSaved(false);
    const result = await adjustBonus(customerId, state, form);
    if (result.isSaved) {
      setRequestKey(crypto.randomUUID());
      setIsSaved(true);
    }

    return result;
  }

  return { requestKey, isSaved, submit };
}

function AdjustFields() {
  const text = useAdminText().bonus.adjust;

  return (
    <>
      <div className="max-w-xs">
        <TextField
          label={text.amount}
          name="amount"
          type="number"
          inputMode="decimal"
          step="0.01"
          required
        />
      </div>
      <TextArea label={text.reason} name="reason" required minLength={3} />
    </>
  );
}

type AdjustFormProps = { customerId: string; firstRequestKey: string };

export function AdjustForm({ customerId, firstRequestKey }: AdjustFormProps) {
  const text = useAdminText().bonus.adjust;
  const { requestKey, isSaved, submit } = useAdjustment(
    customerId,
    firstRequestKey,
  );

  return (
    <section className="mb-6 flex flex-col gap-3">
      <h2 className="text-xl">{text.title}</h2>
      <p className="text-muted-foreground">{text.text}</p>
      <EditForm key={requestKey} action={submit} submitLabel={text.submit}>
        <input type="hidden" name="requestKey" value={requestKey} />
        <AdjustFields />
      </EditForm>
      {isSaved && (
        <p role="status" className="font-medium">
          {text.done}
        </p>
      )}
    </section>
  );
}
