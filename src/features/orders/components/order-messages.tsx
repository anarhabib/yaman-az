'use client';

import { useTranslations } from 'next-intl';

import { Alert } from '@/components/ui/alert';

import type { OrderState } from '../order-request';

// Errors stay next to the form; success is announced by a toast.
export function OrderMessages({ errors }: Pick<OrderState, 'errors'>) {
  const translate = useTranslations('form');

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
