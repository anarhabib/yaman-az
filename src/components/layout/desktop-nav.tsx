import { useTranslations } from 'next-intl';

import { ArrowLink } from '@/components/common/arrow-link';
import { NavPending } from '@/components/motion/nav-pending';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

import { AccountButton } from './account-button';
import { LocaleSwitcher } from './locale-switcher';
import { navItems } from './nav-items';

export function DesktopNav() {
  const translate = useTranslations('nav');

  return (
    <div className="hidden items-center gap-5 lg:flex">
      <nav className="flex gap-1">
        {navItems.map((item) => (
          <Button
            key={item.href}
            asChild
            variant="ghost"
            className="hover:bg-white/15 hover:text-white"
          >
            <Link href={item.href} prefetch>
              {translate(item.key)}
              <NavPending />
            </Link>
          </Button>
        ))}
      </nav>
      <LocaleSwitcher />
      <AccountButton />
      <ArrowLink href="/turlar" size="default">
        {translate('book')}
      </ArrowLink>
    </div>
  );
}
