import type { ComponentProps } from 'react';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';

import { useAdminText } from '../admin-text';

type TextFieldProps = ComponentProps<'input'> & {
  label: string;
  hint?: string;
};

export function TextField({ label, hint, ...input }: TextFieldProps) {
  return (
    <Labelled label={label} hint={hint}>
      <Input {...input} />
    </Labelled>
  );
}

type TextAreaProps = ComponentProps<'textarea'> & { label: string };

export function TextArea({ label, ...input }: TextAreaProps) {
  return (
    <Labelled label={label}>
      <Textarea rows={4} {...input} className="field-sizing-fixed" />
    </Labelled>
  );
}

export function StatusField({ value }: { value?: string }) {
  const adminText = useAdminText();

  return (
    <Labelled label={adminText.status.label}>
      <NativeSelect name="status" defaultValue={value ?? 'draft'}>
        <NativeSelectOption value="draft">
          {adminText.status.draftHint}
        </NativeSelectOption>
        <NativeSelectOption value="published">
          {adminText.status.published}
        </NativeSelectOption>
      </NativeSelect>
    </Labelled>
  );
}
