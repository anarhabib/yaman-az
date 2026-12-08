import type { LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

type ItemListProps = { heading: string; items: string[]; icon: LucideIcon };

export function ItemList({ heading, items, icon: Icon }: ItemListProps) {
  return (
    <Card>
      <CardContent>
        <h2 className="mb-3 text-2xl">{heading}</h2>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <Icon aria-hidden className="text-ring mt-1 size-4 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
