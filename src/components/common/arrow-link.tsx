import { ArrowDownRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  size?: 'default' | 'lg';
};

// A pill with its arrow in a separate circle; the arrow turns on hover.
export function ArrowLink({ href, children, size = 'lg' }: ArrowLinkProps) {
  const circleSize = size === 'lg' ? 'icon-lg' : 'icon';

  return (
    <Link
      href={href}
      prefetch
      className="group/arrow ease-smooth-out inline-flex rounded-full transition-transform duration-200 active:scale-97"
    >
      <span className={buttonVariants({ size })}>{children}</span>
      <span
        aria-hidden
        className={cn(
          buttonVariants({ size: circleSize }),
          'bg-card text-card-foreground',
        )}
      >
        <ArrowDownRight className="ease-smooth-out transition-transform duration-300 group-hover/arrow:-rotate-45 motion-reduce:transition-none" />
      </span>
    </Link>
  );
}
