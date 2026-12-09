import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { navItems } from './nav-items';

export function FooterNav() {
  const translate = useTranslations('nav');

  return (
    <ul className="flex flex-wrap justify-center gap-x-6">
      {navItems.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="hover:text-primary inline-flex min-h-11 items-center"
          >
            {translate(item.key)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
