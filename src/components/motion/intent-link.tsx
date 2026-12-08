'use client';

import { type ComponentProps, useState } from 'react';

import { Link } from '@/i18n/navigation';

/*
 * Loads the whole target page as soon as a click looks likely (hover, touch
 * or keyboard focus), not for every card that scrolls into view.
 */
export function IntentLink(props: ComponentProps<typeof Link>) {
  const [isLikely, setIsLikely] = useState(false);
  const warmUp = () => setIsLikely(true);

  return (
    <Link
      {...props}
      prefetch={isLikely}
      onPointerEnter={warmUp}
      onFocus={warmUp}
    />
  );
}
