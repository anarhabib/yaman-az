import type { ComponentProps } from 'react';

import { addBonusRule } from '@/features/admin/actions/bonus';
import { adminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';

import type { Rule } from './rule-table';

const text = adminText.bonus.rules;

function PercentField(props: ComponentProps<typeof TextField>) {
  return (
    <TextField
      type="number"
      inputMode="decimal"
      step="0.01"
      min="0"
      max="100"
      required
      {...props}
    />
  );
}

// The fields start with the rule that counts now, so a change is one edit.
export function RuleForm({ current }: { current?: Rule }) {
  return (
    <EditForm action={addBonusRule} submitLabel={text.add}>
      <div className="grid gap-4 sm:grid-cols-3">
        <PercentField
          label={`${text.earn}. ${text.earnHint}`}
          name="earnPercent"
          defaultValue={current?.earn_percent}
        />
        <PercentField
          label={`${text.maxSpend}. ${text.maxSpendHint}`}
          name="maxSpendPercent"
          defaultValue={current?.max_spend_percent}
        />
        <TextField
          label={`${text.months}. ${text.monthsHint}`}
          name="validMonths"
          type="number"
          step="1"
          min="1"
          max="120"
          required
          defaultValue={current?.valid_months}
        />
      </div>
    </EditForm>
  );
}
