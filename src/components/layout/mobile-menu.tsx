'use client';

import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

import { LocaleSwitcher } from './locale-switcher';
import { MobileMenuHeader } from './mobile-menu-header';
import { MobileMenuLinks } from './mobile-menu-links';

export function MobileMenu() {
  const translate = useTranslations('nav');

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="secondary"
          size="icon"
          aria-label={translate('menu')}
          className="lg:hidden"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="bg-ink border-none p-4 text-white"
      >
        <MobileMenuHeader />
        <MobileMenuLinks />
        <LocaleSwitcher />
      </SheetContent>
    </Sheet>
  );
}
