import { useLocale, useTranslations } from 'next-intl';

import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import type { Departure } from '@/types/tour';
import { formatDate, formatPrice } from '@/utils/format';

export function DepartureList({ departures }: { departures: Departure[] }) {
  const locale = useLocale();
  const translate = useTranslations('tour');

  return (
    <section>
      <h2 className="mb-4 text-3xl">{translate('dates')}</h2>
      <Card className="py-2">
        <Table className="text-base">
          <TableBody>
            {departures.map((departure) => (
              <TableRow key={departure.startDate}>
                <TableCell className="p-4 whitespace-normal">
                  {formatDate(departure.startDate, locale)} –{' '}
                  {formatDate(departure.endDate, locale)}
                </TableCell>
                <TableCell className="p-4 text-right font-semibold whitespace-normal">
                  {formatPrice(departure.price, departure.currency, locale)} /{' '}
                  {translate('perPerson')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </section>
  );
}
