'use client';

import { useTranslations } from 'next-intl';

import { SheetClose } from '@/components/ui/sheet';
import { Link } from '@/i18n/navigation';

import { navItems } from './nav-items';

export function MobileMenuLinks() {
  const translate = useTranslations('nav');

  return (
    <nav className="flex flex-col">
      {navItems.map((item, index) => (
        <SheetClose key={item.href} asChild>
          <Link
            href={item.href}
            prefetch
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
