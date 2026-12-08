import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { LocaleSwitcher } from './locale-switcher';
import { MobileMenu } from './mobile-menu';
import { navItems } from './nav-items';

export function SiteHeader() {
  const translate = useTranslations('nav');

  return (
    <header className="border-line border-b bg-white">
      <a href="#content" className="text-link sr-only focus:not-sr-only">
        {translate('skip')}
      </a>
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={translate('home')}>
          <Image
            src="/brand/logo.png"
            alt="Yaman Shop & Travel"
            width={103}
            height={64}
            loading="eager"
          />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-link">
              {translate(item.key)}
            </Link>
          ))}
          <LocaleSwitcher />
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
