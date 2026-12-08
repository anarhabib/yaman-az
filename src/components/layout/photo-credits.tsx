import { useTranslations } from 'next-intl';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import credits from '@/config/photo-credits.json';

export function PhotoCredits() {
  const translate = useTranslations('footer');

  return (
    <Accordion type="single" collapsible className="wrap mt-6 text-white/70">
      <AccordionItem value="photos" className="border-t border-white/10">
        <AccordionTrigger className="text-sm">
          {translate('photos')}
        </AccordionTrigger>
        <AccordionContent>
          <ul className="columns-1 gap-6 text-sm sm:columns-2">
            {credits.map((credit) => (
              <li key={credit.file}>
                <a href={credit.page} className="underline">
                  {credit.author}
                </a>
                ,{' '}
                <a href={credit.licenceUrl} className="underline">
                  {credit.licence}
                </a>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
