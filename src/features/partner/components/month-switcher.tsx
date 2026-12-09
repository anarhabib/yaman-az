import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { usePanelLocale } from '@/features/panel/panel-locale';

import { usePartnerText } from '../partner-text';
import {
  currentMonth,
  monthPeriod,
  monthTitle,
  periodQuery,
  shiftMonth,
} from '../report-period';

type MonthSwitcherProps = { month: string; pagePath: string };

type NextArrowProps = { href: string; isOff: boolean };

function NextArrow({ href, isOff }: NextArrowProps) {
  const text = usePartnerText().report;

  return isOff ? (
    <Button variant="ghost" size="icon" aria-label={text.next} disabled>
      <ChevronRight />
    </Button>
  ) : (
    <Button asChild variant="ghost" size="icon" aria-label={text.next}>
      <Link href={href} rel="next" scroll={false}>
        <ChevronRight />
      </Link>
    </Button>
  );
}

// One round control: an arrow to each side of the month. The arrows are small
// buttons of the touch size, and the one to the future is off in this month,
// because nothing has happened in a month that has not begun.
export function MonthSwitcher({ month, pagePath }: MonthSwitcherProps) {
  const text = usePartnerText().report;
  const locale = usePanelLocale();
  const hrefFor = (step: number) =>
    `${pagePath}?${periodQuery(monthPeriod(shiftMonth(month, step)))}`;
  const isCurrent = month >= currentMonth();

  return (
    <PeriodCapsule
      title={monthTitle(month, locale)}
      before={
        <Button asChild variant="ghost" size="icon" aria-label={text.previous}>
          <Link href={hrefFor(-1)} rel="prev" scroll={false}>
            <ChevronLeft />
          </Link>
        </Button>
      }
      after={<NextArrow href={hrefFor(1)} isOff={isCurrent} />}
    />
  );
}

type CapsuleProps = {
  title: string;
  before?: React.ReactNode;
  after?: React.ReactNode;
};

// The round frame with the title of the period; the arrows are optional,
// because a period of any other length has no "month before".
export function PeriodCapsule({ title, before, after }: CapsuleProps) {
  return (
    <div className="bg-card ring-foreground/10 inline-flex items-center rounded-full p-1 ring-1">
      {before}
      <h2 className="min-h-11 min-w-36 content-center px-4 text-center text-lg capitalize">
        {title}
      </h2>
      {after}
    </div>
  );
}
