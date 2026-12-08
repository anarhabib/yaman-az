import type { ReactNode } from 'react';

import { Link } from '@/i18n/navigation';

type AccountLinkProps = { href: string; children: ReactNode };

export function AccountLink({ href, children }: AccountLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center self-start underline underline-offset-4"
    >
      {children}
    </Link>
  );
}
