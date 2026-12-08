'use client';

import { startTransition, useActionState, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { adminText } from '@/features/admin/admin-text';
import { changeRole } from '@/features/admin/actions/roles';
import { FormErrors } from '@/features/admin/components/form-errors';
import { type AppRole, appRoles } from '@/features/admin/roles';

type RoleFormProps = { userId: string; role: AppRole; name: string };

export function RoleForm({ userId, role, name }: RoleFormProps) {
  const [choice, setChoice] = useState<string>(role);
  const [error, save, isPending] = useActionState(
    () => changeRole(userId, choice),
    '',
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <NativeSelect
        className="w-40"
        aria-label={`${adminText.customers.role}: ${name}`}
        value={choice}
        onChange={(event) => setChoice(event.target.value)}
      >
        {appRoles.map((option) => (
          <NativeSelectOption key={option} value={option}>
            {adminText.roles[option]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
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
