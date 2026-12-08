'use client';

import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { LocaleSwitcher } from './locale-switcher';
import { navItems } from './nav-items';

const menuId = 'mobile-menu';

function closeMenu() {
  document.getElementById(menuId)?.hidePopover();
}

export function MobileMenu() {
  const translate = useTranslations('nav');

  return (
    <div className="md:hidden">
      <button popoverTarget={menuId} className="button-secondary">
        {translate('menu')}
      </button>
      <nav
        id={menuId}
        popover="auto"
        className="border-line fixed inset-x-4 top-20 m-0 w-auto flex-col rounded-xl border bg-white p-4 shadow-xl open:flex"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeMenu}
            className="text-link min-h-12"
          >
            {translate(item.key)}
          </Link>
        ))}
        <LocaleSwitcher />
      </nav>
    </div>
  );
}
