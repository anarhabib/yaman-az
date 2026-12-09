'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const refreshMilliseconds = 5000;

// The customer shows the code in their own cabinet, so the worker's page has
// to look again from time to time.
export function AutoRefresh() {
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') router.refresh();
    }, refreshMilliseconds);

    return () => clearInterval(timer);
  }, [router]);

  return null;
}
