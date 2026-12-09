'use client';

import { type ReactNode, useSyncExternalStore } from 'react';

const scrolledAfter = 24;

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });

  return () => window.removeEventListener('scroll', onChange);
}

// Fixed navbar that tightens and darkens once the page moves under it.
export function HeaderBar({ children }: { children: ReactNode }) {
  const isScrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > scrolledAfter,
    () => false,
  );

  return (
    <header
      data-scrolled={isScrolled || undefined}
      className="group/header ease-smooth-out pointer-events-none fixed inset-x-0 top-0 z-30 pt-[calc(var(--frame-inset)*2)] transition-[padding] duration-300 data-scrolled:pt-(--frame-inset) motion-reduce:transition-none"
    >
      {children}
    </header>
  );
}
