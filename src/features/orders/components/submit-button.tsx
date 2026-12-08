'use client';

import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';

export function SubmitButton({ isPending }: { isPending: boolean }) {
  const translate = useTranslations('form');

  return (
    <Button type="submit" size="lg" disabled={isPending}>
      {isPending && <LoaderCircle className="motion-safe:animate-spin" />}
      {translate(isPending ? 'wait' : 'submit')}
    </Button>
  );
}
