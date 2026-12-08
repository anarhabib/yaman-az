'use client';

import { useTranslations } from 'next-intl';

import { Alert } from '@/components/ui/alert';

import type { AccountState } from '../form-state';

export function FormMessages({ errors, notice }: AccountState) {
  const translate = useTranslations('account');

  if (notice) {
    return <Alert role="status">{translate(`notices.${notice}`)}</Alert>;
  }
  if (errors.length === 0) return null;

  return (
    <Alert variant="destructive" className="motion-safe:animate-shake">
      <ul>
        {errors.map((error) => (
          <li key={error}>{translate(`errors.${error}`)}</li>
        ))}
      </ul>
    </Alert>
  );
}
