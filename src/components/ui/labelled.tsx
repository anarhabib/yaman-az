import type { ReactNode } from 'react';

type LabelledProps = { label: string; children: ReactNode };

export function Labelled({ label, children }: LabelledProps) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-base font-semibold">
      {label}
      {children}
    </label>
  );
}
