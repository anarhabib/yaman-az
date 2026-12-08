import { type ReactNode, ViewTransition } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type RegionTabProps = {
  href: string;
  isActive: boolean;
  children: ReactNode;
};

export function RegionTab({ href, isActive, children }: RegionTabProps) {
  return (
    <Link
      href={href}
      scroll={false}
      prefetch
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        buttonVariants({ variant: 'ghost' }),
        'relative isolate px-4',
      )}
    >
      {/* The same named pill moves from the old tab to the new one. */}
      {isActive && (
        <ViewTransition name="region-pill">
          <span className="bg-primary absolute inset-0 -z-10 rounded-full" />
        </ViewTransition>
      )}
      {children}
    </Link>
  );
}
