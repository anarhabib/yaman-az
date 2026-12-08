import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { Card, CardContent } from '@/components/ui/card';

type ContactCardProps = {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
};

export function ContactCard({ label, icon: Icon, children }: ContactCardProps) {
  return (
    <Card>
      <CardContent>
        <dt className="text-muted-foreground flex items-center gap-2">
          <Icon aria-hidden className="size-4" />
          {label}
        </dt>
        <dd className="mt-2 text-2xl wrap-break-word">{children}</dd>
      </CardContent>
    </Card>
  );
}
