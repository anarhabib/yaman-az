'use client';

import { TravelLoader } from './travel-loader';

// A click far down the page would otherwise leave the loader out of sight.
function showFromTop(node: HTMLDivElement | null) {
  node?.scrollIntoView({ block: 'start', behavior: 'instant' });
}

// Framed like a page hero, so the navbar stays readable on top of it.
export function PageLoading({ label }: { label: string }) {
  return (
    <div ref={showFromTop} className="p-(--frame-inset)">
      <div className="bg-ink grid min-h-[70svh] place-items-center rounded-3xl text-white">
        <TravelLoader label={label} className="motion-safe:animate-appear" />
      </div>
    </div>
  );
}
