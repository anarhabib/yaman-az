import { describe, expect, it } from 'vitest';

import { sumReport } from '../src/features/partner/report';
import partnerAz from '../messages/partner.az.json';
import { buildReportCsv } from '../src/features/partner/report-csv';
import {
  currentMonth,
  fileSuffix,
  monthPeriod,
  periodTitle,
  readPeriod,
  readPresets,
  shiftMonth,
  wholeMonth,
} from '../src/features/partner/report-period';

const now = new Date('2026-12-09T08:00:00Z');

const row = {
  confirmedAt: '2026-12-09T08:30:00Z',
  customerName: 'Aysel M.',
  amount: 30,
  percent: 50,
  reimbursement: 15,
};

describe('report months', () => {
  it('moves a month across the year', () => {
    expect(shiftMonth('2026-12', 1)).toBe('2027-01');
    expect(shiftMonth('2027-01', -1)).toBe('2026-12');
    expect(shiftMonth('2026-05', -5)).toBe('2025-12');
  });

  it('counts the month in Baku time', () => {
    // 21:30 UTC is already 01:30 of the next day in Baku (UTC+4).
    expect(currentMonth(new Date('2026-12-31T21:30:00Z'))).toBe('2027-01');
    expect(currentMonth(new Date('2026-12-31T19:30:00Z'))).toBe('2026-12');
  });

  it('knows the first and the last day of a month', () => {
    expect(monthPeriod('2026-12')).toEqual({
      from: '2026-12-01',
      to: '2026-12-31',
    });
    expect(monthPeriod('2028-02')).toEqual({
      from: '2028-02-01',
      to: '2028-02-29',
    });
    expect(monthPeriod('2026-02').to).toBe('2026-02-28');
  });
});

describe('report period', () => {
  it('reads two days from the address', () => {
    const period = readPeriod({ from: '2026-09-01', to: '2026-11-30' }, now);

    expect(period).toEqual({ from: '2026-09-01', to: '2026-11-30' });
  });

  it('puts the days in order when they come the wrong way round', () => {
    const period = readPeriod({ from: '2026-11-30', to: '2026-09-01' }, now);

    expect(period).toEqual({ from: '2026-09-01', to: '2026-11-30' });
  });

  it('cuts a period of more than 366 days from its start', () => {
    const period = readPeriod({ from: '2020-01-01', to: '2026-12-09' }, now);

    expect(period.to).toBe('2026-12-09');
    expect(period.from).toBe('2025-12-09');
  });

  it('keeps one whole year, 2026, as asked', () => {
    const year = { from: '2026-01-01', to: '2026-12-31' };

    expect(readPeriod(year, now)).toEqual(year);
  });
});

describe('report period from the address', () => {
  it('reads the month of an older link', () => {
    expect(readPeriod({ month: '2026-02' }, now)).toEqual({
      from: '2026-02-01',
      to: '2026-02-28',
    });
  });

  it.each([
    {},
    { from: '2026-09-01' },
    { from: 'x', to: 'y' },
    { from: '2026-02-30', to: '2026-03-01' },
    { month: '2026-13' },
    { from: ['2026-09-01'], to: '2026-10-01' },
  ])('falls back to this month for %j', (params) => {
    expect(readPeriod(params, now)).toEqual(monthPeriod('2026-12'));
  });
});

describe('report period names', () => {
  it('knows a period that is exactly one month', () => {
    expect(wholeMonth(monthPeriod('2026-12'))).toBe('2026-12');
    expect(wholeMonth({ from: '2026-12-01', to: '2026-12-30' })).toBeNull();
    expect(wholeMonth({ from: '2026-11-01', to: '2026-12-31' })).toBeNull();
  });
});

describe('ready periods', () => {
  it('has ready periods that end this month or this year', () => {
    const presets = Object.fromEntries(
      readPresets(now).map(({ key, period }) => [key, period]),
    );

    expect(presets.thisMonth).toEqual({ from: '2026-12-01', to: '2026-12-31' });
    expect(presets.lastMonth).toEqual({ from: '2026-11-01', to: '2026-11-30' });
    expect(presets.last3Months).toEqual({
      from: '2026-10-01',
      to: '2026-12-31',
    });
    expect(presets.thisYear).toEqual({ from: '2026-01-01', to: '2026-12-31' });
  });
});

describe('report period names and files', () => {
  it('names a month, and any other period by its two days', () => {
    expect(periodTitle(monthPeriod('2026-12'), 'az')).toBe('dekabr 2026');
    expect(periodTitle({ from: '2026-09-01', to: '2026-11-30' }, 'az')).toBe(
      '01.09.2026 – 30.11.2026',
    );
  });

  it('names the file by the month or by the two days', () => {
    expect(fileSuffix(monthPeriod('2026-12'))).toBe('2026-12');
    expect(fileSuffix({ from: '2026-09-01', to: '2026-11-30' })).toBe(
      '2026-09-01_2026-11-30',
    );
  });
});

describe('report totals', () => {
  it('adds money without drifting', () => {
    const rows = [0.1, 0.2].map((amount) => ({
      ...row,
      amount,
      reimbursement: amount,
    }));

    expect(sumReport(rows)).toEqual({
      count: 2,
      amount: 0.3,
      reimbursement: 0.3,
    });
  });
});

function buildCsv(rows: (typeof row)[]) {
  return buildReportCsv(rows, partnerAz.report, 'az');
}

describe('report file', () => {
  it('starts with a byte order mark and ends every line with CRLF', () => {
    const csv = buildCsv([row]);

    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv.split('\r\n')).toHaveLength(3);
  });

  it('writes numbers with a decimal comma between semicolons', () => {
    const [, line] = buildCsv([row]).split('\r\n');

    expect(line.endsWith(';30,00;50,00;15,00')).toBe(true);
  });

  it('quotes a name and doubles its quotes', () => {
    const csv = buildCsv([{ ...row, customerName: 'A "B"; C' }]);

    expect(csv).toContain('"A ""B""; C"');
  });

  it.each(['=1+1', '+1', '-1', '@SUM(A1)', '\tx'])(
    'does not let a name that starts with %j run as a formula',
    (name) => {
      const csv = buildCsv([{ ...row, customerName: name }]);

      expect(csv).toContain(`"'${name}"`);
    },
  );
});
