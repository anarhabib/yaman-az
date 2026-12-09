import { useAdminText } from '@/features/admin/admin-text';
import {
  completeOrder,
  confirmOrder,
} from '@/features/admin/actions/order-status';
import { CancelOrderButton } from '@/features/admin/components/cancel-order-button';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';

import type { OrderPageData } from './load-order';

type ActionsProps = Pick<OrderPageData, 'order' | 'suggestedRate'>;

function RateField({ order, suggestedRate }: ActionsProps) {
  const adminText = useAdminText();
  const label = adminText.orders.rateLabel.replace(
    '{currency}',
    order.currency,
  );

  return (
    <div className="max-w-xs">
      <TextField
        label={label}
        hint={adminText.orders.rateHint}
        name="rate"
        type="number"
        step="0.0001"
        min="0.0001"
        max="999999"
        required
        defaultValue={suggestedRate}
      />
    </div>
  );
}

export function OrderActions({ order, suggestedRate }: ActionsProps) {
  const adminText = useAdminText();

  if (order.status === 'cancelled') return null;

  return (
    <div className="mt-6 flex flex-col items-start gap-4">
      {order.status === 'new' && (
        <EditForm
          action={confirmOrder.bind(null, order.id)}
          submitLabel={adminText.orders.confirm}
        >
          {order.currency !== 'AZN' && (
            <RateField order={order} suggestedRate={suggestedRate} />
          )}
        </EditForm>
      )}
      {order.status === 'confirmed' && (
        <EditForm
          action={completeOrder.bind(null, order.id)}
          submitLabel={adminText.orders.complete}
        />
      )}
      <CancelOrderButton orderId={order.id} />
    </div>
  );
}
