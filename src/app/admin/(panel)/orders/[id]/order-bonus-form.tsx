import { applyOrderBonus } from '@/features/admin/actions/bonus';
import { adminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';
import { formatBonus } from '@/features/bonus/format-bonus';

import type { OrderPageData } from './load-order';

const text = adminText.orders.bonus;

type OrderBonusFormProps = {
  orderId: string;
  bonus: NonNullable<OrderPageData['bonus']>;
};

export function OrderBonusForm({ orderId, bonus }: OrderBonusFormProps) {
  const hint = text.text
    .replace('{balance}', formatBonus(bonus.balance, 'az'))
    .replace('{max}', formatBonus(bonus.max, 'az'));

  return (
    <section className="mt-6 flex flex-col gap-3">
      <h2 className="text-xl">{text.title}</h2>
      <p className="text-muted-foreground">{hint}</p>
      <EditForm
        action={applyOrderBonus.bind(null, orderId)}
        submitLabel={text.submit}
      >
        <div className="max-w-xs">
          <TextField
            label={text.amount}
            name="amount"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            max={bonus.max}
            required
            defaultValue={bonus.max}
          />
        </div>
      </EditForm>
    </section>
  );
}
