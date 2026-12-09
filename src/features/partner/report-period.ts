import { getBakuToday } from '@/utils/baku-date';

// A report covers the days from "from" to "to", both counted, as YYYY-MM-DD
// in Baku time. At most 366 days, the same as the database allows.
export type ReportPeriod = { from: string; to: string };

export const maxPeriodDays = 366;

const dayPattern = /^\d{4}-\d{2}-\d{2}$/;
const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;
const dayMs = 24 * 60 * 60 * 1000;

function toTime(day: string) {
  return Date.parse(`${day}T00:00:00Z`);
}

function toDay(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}

// "2026-02-30" has the right shape and is not a day.
function isDay(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    dayPattern.test(value) &&
    toDay(toTime(value)) === value
  );
}

export function currentMonth(now: Date = new Date()) {
  return getBakuToday(now).slice(0, 7);
}

export function shiftMonth(month: string, step: number) {
  const [year, number] = month.split('-').map(Number);
  const index = year * 12 + (number - 1) + step;
  const shiftedMonth = String((index % 12) + 1).padStart(2, '0');

  return `${Math.floor(index / 12)}-${shiftedMonth}`;
}

export function monthPeriod(month: string): ReportPeriod {
  const nextStart = toTime(`${shiftMonth(month, 1)}-01`);

  return { from: `${month}-01`, to: toDay(nextStart - dayMs) };
}

// The month that the period is exactly, or null for any other period.
export function wholeMonth(period: ReportPeriod) {
  const month = period.from.slice(0, 7);
  const { to } = monthPeriod(month);

  return period.from === `${month}-01` && period.to === to ? month : null;
}

// A period too long is cut from its start, so the last day stays as asked.
function limit({ from, to }: ReportPeriod): ReportPeriod {
  const [first, last] = from > to ? [to, from] : [from, to];
  const days = (toTime(last) - toTime(first)) / dayMs + 1;
  if (days <= maxPeriodDays) return { from: first, to: last };

  return { from: toDay(toTime(last) - (maxPeriodDays - 1) * dayMs), to: last };
}

type Params = Record<string, string | string[] | undefined>;

// The period from the address: ?from=&to=, or ?month= of the older links, or
// this month when the address says nothing usable.
export function readPeriod(params: Params, now: Date = new Date()) {
  const { from, to, month } = params;
  if (isDay(from) && isDay(to)) return limit({ from, to });
  if (typeof month === 'string' && monthPattern.test(month)) {
    return monthPeriod(month);
  }

  return monthPeriod(currentMonth(now));
}

export function periodQuery({ from, to }: ReportPeriod) {
  return `from=${from}&to=${to}`;
}

export function fileSuffix(period: ReportPeriod) {
  return wholeMonth(period) ?? `${period.from}_${period.to}`;
}

export type PresetKey = 'thisMonth' | 'lastMonth' | 'last3Months' | 'thisYear';

// The ready periods: the ones a worker asks for most, one tap each.
export function readPresets(now: Date = new Date()) {
  const month = currentMonth(now);
  const year = month.slice(0, 4);

  return [
    { key: 'thisMonth', period: monthPeriod(month) },
    { key: 'lastMonth', period: monthPeriod(shiftMonth(month, -1)) },
    {
      key: 'last3Months',
      period: {
        from: monthPeriod(shiftMonth(month, -2)).from,
        to: monthPeriod(month).to,
      },
    },
    { key: 'thisYear', period: { from: `${year}-01-01`, to: `${year}-12-31` } },
  ] satisfies { key: PresetKey; period: ReportPeriod }[];
}

// "01.12.2026", the way the report shows a day.
export function formatDay(day: string) {
  return day.split('-').reverse().join('.');
}

export function monthTitle(month: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01T00:00:00Z`));
}

export function periodTitle(period: ReportPeriod, locale: string) {
  const month = wholeMonth(period);

  return month
    ? monthTitle(month, locale)
    : `${formatDay(period.from)} – ${formatDay(period.to)}`;
}
