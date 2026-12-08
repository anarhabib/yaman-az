import type { ReactNode } from 'react';

import { Label } from '@/components/ui/label';

type LabelledProps = { label: string; children: ReactNode };

export function Labelled({ label, children }: LabelledProps) {
  return (
    <Label className="min-w-0 flex-col items-stretch gap-1.5 select-auto">
      <span className="text-muted-foreground">{label}</span>
      {children}
    </Label>
  );
}
