'use client';

import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { SheetClose, SheetTitle } from '@/components/ui/sheet';

export function MobileMenuHeader() {
  const translate = useTranslations('nav');

  return (
    <div className="flex items-center justify-between">
      <SheetTitle className="text-white">{translate('menu')}</SheetTitle>
      <SheetClose asChild>
        <Button variant="secondary" size="icon" aria-label={translate('close')}>
          <X />
        </Button>
      </SheetClose>
    </div>
  );
}
