'use client';

import { useEffect, useState } from 'react';

// "4:59", counting down to the moment. It is empty until the page has loaded,
// so that the server and the browser render the same text.
export function useTimeLeft(expiresAt: string) {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    function tick() {
      const left = Math.ceil(
        (new Date(expiresAt).getTime() - Date.now()) / 1000,
      );
      setSeconds(Math.max(left, 0));
    }

    tick();
    const timer = setInterval(tick, 1000);

    return () => clearInterval(timer);
  }, [expiresAt]);

  if (seconds === null) return '';

  const rest = String(seconds % 60).padStart(2, '0');

  return `${Math.floor(seconds / 60)}:${rest}`;
}
