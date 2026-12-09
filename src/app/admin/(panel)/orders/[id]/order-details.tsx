import { Card, CardContent } from '@/components/ui/card';
import { useAdminText } from '@/features/admin/admin-text';
import { usePanelLocale } from '@/features/panel/panel-locale';

import type { OrderPageData } from './load-order';
import { type Fact, orderFacts } from './order-facts';

function FactItem({ fact }: { fact: Fact }) {
  return (
    <div className="min-w-0">
      <dt className="text-muted-foreground text-sm">{fact.label}</dt>
      <dd className="font-medium break-words">
        {fact.href ? (
          <a href={fact.href} className="underline">
            {fact.value}
          </a>
        ) : (
          fact.value
        )}
      </dd>
    </div>
  );
}

export function OrderDetails({ order }: { order: OrderPageData['order'] }) {
  const text = useAdminText().orders;
  const locale = usePanelLocale();

  return (
    <Card>
      <CardContent>
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {orderFacts(order, text, locale).map((fact) => (
            <FactItem key={fact.label} fact={fact} />
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
