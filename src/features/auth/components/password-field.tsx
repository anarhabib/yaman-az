'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { passwordLength } from '../account-form';

export function PasswordField({ isNew = false }: { isNew?: boolean }) {
  const translate = useTranslations('account.fields');
  const [isVisible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1">
      <Labelled label={translate(isNew ? 'newPassword' : 'password')}>
        <Input
          type={isVisible ? 'text' : 'password'}
          name="password"
          required
          minLength={isNew ? passwordLength.min : undefined}
          maxLength={passwordLength.max}
          autoComplete={isNew ? 'new-password' : 'current-password'}
        />
      </Labelled>
      <Label className="min-h-11 self-start">
        <Checkbox
          checked={isVisible}
          onCheckedChange={(checked) => setVisible(checked === true)}
        />
        {translate('showPassword')}
      </Label>
    </div>
  );
}
