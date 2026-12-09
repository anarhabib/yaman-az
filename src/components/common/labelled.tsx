import type { ReactNode } from 'react';

import { Label } from '@/components/ui/label';

type LabelledProps = { label: string; hint?: string; children: ReactNode };

// The label stays one short line above the field and the longer explanation
// goes under it, so fields in one row start at the same height.
export function Labelled({ label, hint, children }: LabelledProps) {
  return (
    <Label className="min-w-0 flex-col items-stretch gap-1.5 select-auto">
      <span className="text-muted-foreground">{label}</span>
      {children}
      {hint && (
        <span className="text-muted-foreground text-xs leading-snug font-normal">
          {hint}
        </span>
      )}
    </Label>
  );
}
