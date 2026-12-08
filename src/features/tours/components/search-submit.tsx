'use client';

import { LoaderCircle, Search } from 'lucide-react';
import { useFormStatus } from 'react-dom';

import { Button } from '@/components/ui/button';

export function SearchSubmit({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      aria-busy={pending}
      className="col-span-2 self-end sm:col-span-1"
    >
      {pending ? (
        <LoaderCircle className="motion-safe:animate-spin" />
      ) : (
        <Search />
      )}
      {label}
    </Button>
  );
}
