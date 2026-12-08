import type { ComponentProps } from 'react';

import { Labelled } from '@/components/ui/labelled';

type TextFieldProps = ComponentProps<'input'> & { label: string };

export function TextField({ label, ...input }: TextFieldProps) {
  return (
    <Labelled label={label}>
      <input {...input} className="field" />
    </Labelled>
  );
}

type TextAreaProps = ComponentProps<'textarea'> & { label: string };

export function TextArea({ label, ...input }: TextAreaProps) {
  return (
    <Labelled label={label}>
      <textarea rows={4} {...input} className="field py-2" />
    </Labelled>
  );
}

export function StatusField({ value }: { value?: string }) {
  return (
    <Labelled label="Status">
      <select name="status" defaultValue={value ?? 'draft'} className="field">
        <option value="draft">Qaralama (saytda görünmür)</option>
        <option value="published">Dərc edilib</option>
      </select>
    </Labelled>
  );
}
