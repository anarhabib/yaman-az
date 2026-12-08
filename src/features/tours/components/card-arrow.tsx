import { ArrowRight } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';

// Decoration only: the card's title link already covers the whole card.
export function CardArrow() {
  return (
    <span
      aria-hidden
      className={buttonVariants({ size: 'icon-sm', className: 'shrink-0' })}
    >
      <ArrowRight className="ease-smooth-out transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none" />
    </span>
  );
}
