'use client';

import { useTranslations } from 'next-intl';

import { SheetClose } from '@/components/ui/sheet';
import { Link } from '@/i18n/navigation';

import { navItems } from './nav-items';

// The account page depends on who is signed in, so it is not prefetched.
const menuItems = [
  ...navItems.map((item) => ({ ...item, prefetch: true })),
  { href: '/kabinet', key: 'account', prefetch: null },
];

export function MobileMenuLinks() {
  const translate = useTranslations('nav');

  return (
    <nav className="flex flex-col">
      {menuItems.map((item, index) => (
        <SheetClose key={item.href} asChild>
          <Link
            href={item.href}
            prefetch={item.prefetch}
            style={{ animationDelay: `${80 + index * 40}ms` }}
            className="motion-safe:animate-rise border-b border-white/10 py-3 text-3xl"
          >
            {translate(item.key)}
          </Link>
        </SheetClose>
      ))}
    </nav>
  );
}
