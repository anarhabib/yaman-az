import { Globe, Plane } from 'lucide-react';

import { cn } from '@/lib/utils';

type TravelLoaderProps = { label: string; className?: string };

// A plane circling the globe, with a lime trail behind it.
export function TravelLoader({ label, className }: TravelLoaderProps) {
  return (
    <span role="status" className={cn('relative block size-24', className)}>
      <span
        aria-hidden
        className="absolute inset-0 rounded-full border border-dashed border-current opacity-30"
      />
      <Globe
        aria-hidden
        className="absolute inset-0 m-auto size-1/3 motion-safe:animate-pulse"
      />
      <span
        aria-hidden
        className="absolute inset-0 [animation-duration:1.6s] motion-safe:animate-spin"
      >
        <span className="to-primary absolute inset-0 rounded-full bg-conic from-transparent from-40% mask-[radial-gradient(farthest-side,transparent_calc(100%-3px),black_calc(100%-2px))]" />
        <Plane className="fill-primary text-primary absolute -top-2.5 left-1/2 size-5 -translate-x-1/2 rotate-45" />
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
