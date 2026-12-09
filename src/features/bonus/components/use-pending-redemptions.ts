'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { fetchPendingRedemptions } from '../actions/redemption';
import type { PendingRedemption } from '../redemption-repository';

const pollMilliseconds = 4000;

// Keeps the list of waiting requests fresh while the page is open. When a
// request is gone (confirmed, expired or cancelled) the page is refreshed, so
// that the balance and the history follow.
export function usePendingRedemptions(initial: PendingRedemption[]) {
  const router = useRouter();
  const [requests, setRequests] = useState(initial);
  const knownIds = useRef(new Set(initial.map((request) => request.id)));

  useEffect(() => {
    async function poll() {
      if (document.visibilityState !== 'visible') return;

      const next = await fetchPendingRedemptions().catch(() => null);
      if (!next) return;

      const nextIds = new Set(next.map((request) => request.id));
      const isAnyGone = [...knownIds.current].some((id) => !nextIds.has(id));
      knownIds.current = nextIds;
      setRequests(next);
      if (isAnyGone) router.refresh();
    }

    const timer = setInterval(poll, pollMilliseconds);

    return () => clearInterval(timer);
  }, [router]);

  return requests;
}
