'use client';

import { Alert } from '@/components/ui/alert';

export function FormErrors({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;

  // Shake motion adapted from transitions.dev ("error state shake").
  return (
    <Alert variant="destructive" className="motion-safe:animate-shake">
      <ul>
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    </Alert>
  );
}
