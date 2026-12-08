'use client';

import type { ReactNode } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { type Locale, locales } from '@/types/tour';

const names = { az: 'Azərbaycanca', ru: 'Rusca', en: 'İngiliscə' };

type LanguageSectionsProps = { panels: Record<Locale, ReactNode> };

export function LanguageSections({ panels }: LanguageSectionsProps) {
  return (
    <Card className="gap-1 py-3">
      <CardContent>
        <p className="text-muted-foreground text-sm">
          Rus və ingilis mətni boş qalsa, saytda Azərbaycanca göstərilir.
        </p>
        <Accordion type="multiple" defaultValue={['az']}>
          {locales.map((locale) => (
            <AccordionItem key={locale} value={locale}>
              <AccordionTrigger>{names[locale]}</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3">
                {panels[locale]}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
