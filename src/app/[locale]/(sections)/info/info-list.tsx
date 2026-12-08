import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import type { getInfoPages } from '@/features/info/info-repository';
import type { Locale } from '@/types/tour';

type InfoPages = Awaited<ReturnType<typeof getInfoPages>>;

export function InfoList({
  pages,
  locale,
}: {
  pages: InfoPages;
  locale: Locale;
}) {
  return (
    <Card className="py-2">
      <CardContent>
        <Accordion type="single" collapsible>
          {pages.map((page) => (
            <AccordionItem key={page.slug} value={page.slug}>
              <AccordionTrigger heading="h2" className="text-lg">
                {page.title[locale]}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground whitespace-pre-line">
                {page.body[locale]}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
