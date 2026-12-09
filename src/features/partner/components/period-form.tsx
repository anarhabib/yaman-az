import { Labelled } from '@/components/common/labelled';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { usePartnerText } from '../partner-text';
import type { ReportPeriod } from '../report-period';

type PeriodFormProps = { period: ReportPeriod; pagePath: string };

// Any two days. A plain form that opens the page with ?from=&to=, so it works
// without a script, and the address of the result can be kept or sent.
export function PeriodForm({ period, pagePath }: PeriodFormProps) {
  const text = usePartnerText().report;

  return (
    <form
      action={pagePath}
      className="grid grid-cols-2 items-end gap-3 sm:grid-cols-[1fr_1fr_auto]"
    >
      <Labelled label={text.from}>
        <Input type="date" name="from" required defaultValue={period.from} />
      </Labelled>
      <Labelled label={text.to}>
        <Input type="date" name="to" required defaultValue={period.to} />
      </Labelled>
      <Button type="submit" className="col-span-2 sm:col-span-1">
        {text.show}
      </Button>
      <p className="text-muted-foreground col-span-2 text-xs sm:col-span-3">
        {text.limit}
      </p>
    </form>
  );
}
