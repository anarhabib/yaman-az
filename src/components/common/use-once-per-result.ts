'use client';

import { useEffect, useRef } from 'react';

// Runs once for each new result of a form action, never again on re-render.
export function useOncePerResult(result: object | undefined, run: () => void) {
  const handled = useRef<object>(undefined);

  useEffect(() => {
    if (!result || handled.current === result) return;

    handled.current = result;
    run();
  }, [result, run]);
}
