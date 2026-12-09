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

import { useAdminText } from '../admin-text';

type LanguageSectionsProps = { panels: Record<Locale, ReactNode> };

export function LanguageSections({ panels }: LanguageSectionsProps) {
  const adminText = useAdminText();

  return (
    <Card className="gap-1 py-3">
      <CardContent>
        <p className="text-muted-foreground text-sm">
          {adminText.languages.fallback}
        </p>
        <Accordion type="multiple" defaultValue={['az']}>
          {locales.map((locale) => (
            <AccordionItem key={locale} value={locale}>
              <AccordionTrigger>{adminText.languages[locale]}</AccordionTrigger>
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
