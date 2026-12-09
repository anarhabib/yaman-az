import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { partnerText } from '../partner-text';
import { currentMonth, monthTitle, shiftMonth } from '../report';

const text = partnerText.report;

type MonthSwitcherProps = { month: string; pagePath: string };

// One round control: an arrow to each side of the month. The arrows are small
// buttons of the touch size, and the one to the future is off in this month,
// because nothing has happened in a month that has not begun.
export function MonthSwitcher({ month, pagePath }: MonthSwitcherProps) {
  const hrefFor = (step: number) =>
    `${pagePath}?month=${shiftMonth(month, step)}`;
  const isCurrent = month >= currentMonth();

  return (
    <div className="bg-card inline-flex items-center rounded-full p-1 ring-1 ring-foreground/10">
      <Button asChild variant="ghost" size="icon" aria-label={text.previous}>
        <Link href={hrefFor(-1)} rel="prev" scroll={false}>
          <ChevronLeft />
        </Link>
      </Button>
      <h2 className="min-w-36 px-2 text-center text-lg capitalize">
        {monthTitle(month)}
      </h2>
      {isCurrent ? (
        <Button variant="ghost" size="icon" aria-label={text.next} disabled>
          <ChevronRight />
        </Button>
      ) : (
        <Button asChild variant="ghost" size="icon" aria-label={text.next}>
          <Link href={hrefFor(1)} rel="next" scroll={false}>
            <ChevronRight />
          </Link>
        </Button>
      )}
    </div>
  );
}
