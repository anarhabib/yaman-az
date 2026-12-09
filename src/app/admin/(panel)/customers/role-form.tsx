'use client';

import { startTransition, useActionState, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { changeRole } from '@/features/admin/actions/roles';
import { useAdminText } from '@/features/admin/admin-text';
import { FormErrors } from '@/features/admin/components/form-errors';
import { type AppRole, appRoles } from '@/features/admin/roles';

type RoleSelectProps = {
  value: string;
  label: string;
  onChange: (value: string) => void;
};

function RoleSelect({ value, label, onChange }: RoleSelectProps) {
  const adminText = useAdminText();

  return (
    <NativeSelect
      className="w-40"
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {appRoles.map((option) => (
        <NativeSelectOption key={option} value={option}>
          {adminText.roles[option]}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

type RoleFormProps = { userId: string; role: AppRole; name: string };

export function RoleForm({ userId, role, name }: RoleFormProps) {
  const adminText = useAdminText();
  const [choice, setChoice] = useState<string>(role);
  const [error, save, isPending] = useActionState(
    () => changeRole(userId, choice),
    '',
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <RoleSelect
        value={choice}
        label={`${adminText.customers.role}: ${name}`}
        onChange={setChoice}
      />
      <Button
        disabled={isPending || choice === role}
        onClick={() => startTransition(save)}
      >
        {isPending ? adminText.common.wait : adminText.common.save}
      </Button>
      {error && <FormErrors errors={[error]} />}
    </div>
  );
}
