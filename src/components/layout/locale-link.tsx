'use client';

import { type ComponentProps, useState } from 'react';
import Link from 'next/link';

import { LocalePending } from './locale-pending';

/*
 * A plain Next link: the next-intl one would add "/az" and be redirected.
 * The other language is loaded ahead once a click looks likely.
 */
export function LocaleLink({
  children,
  ...props
}: ComponentProps<typeof Link>) {
  const [isLikely, setIsLikely] = useState(false);
  const warmUp = () => setIsLikely(true);

  return (
    <Link
      {...props}
      scroll={false}
      prefetch={isLikely}
      onPointerEnter={warmUp}
      onFocus={warmUp}
    >
      {children}
      <LocalePending />
    </Link>
  );
}
