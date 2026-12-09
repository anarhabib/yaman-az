import { applyOrderBonus } from '@/features/admin/actions/bonus';
import { useAdminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';
import { formatBonus } from '@/features/bonus/format-bonus';
import { usePanelLocale } from '@/features/panel/panel-locale';

import type { OrderPageData } from './load-order';

type OrderBonusFormProps = {
  orderId: string;
  bonus: NonNullable<OrderPageData['bonus']>;
};

function describeBonus(
  template: string,
  bonus: OrderBonusFormProps['bonus'],
  locale: string,
) {
  return template
    .replace('{balance}', formatBonus(bonus.balance, locale))
    .replace('{max}', formatBonus(bonus.max, locale));
}

export function OrderBonusForm({ orderId, bonus }: OrderBonusFormProps) {
  const text = useAdminText().orders.bonus;
  const hint = describeBonus(text.text, bonus, usePanelLocale());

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
