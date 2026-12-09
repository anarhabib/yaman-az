import { describe, expect, it } from 'vitest';

import {
  currentMonth,
  readMonth,
  shiftMonth,
  sumReport,
} from '../src/features/partner/report';
import { buildReportCsv } from '../src/features/partner/report-csv';

const row = {
  confirmedAt: '2026-12-09T08:30:00Z',
  customerName: 'Aysel M.',
  amount: 30,
  percent: 50,
  reimbursement: 15,
};

describe('report months', () => {
  it('reads a month from the address, and falls back to this month', () => {
    expect(readMonth('2026-02')).toBe('2026-02');
    expect(readMonth('2026-13')).toBe(currentMonth());
    expect(readMonth('x')).toBe(currentMonth());
    expect(readMonth(undefined)).toBe(currentMonth());
    expect(readMonth(['2026-02'])).toBe(currentMonth());
  });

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

describe('report file', () => {
  it('starts with a byte order mark and ends every line with CRLF', () => {
    const csv = buildReportCsv([row]);

    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv.split('\r\n')).toHaveLength(3);
  });

  it('writes numbers with a decimal comma between semicolons', () => {
    const [, line] = buildReportCsv([row]).split('\r\n');

    expect(line.endsWith(';30,00;50,00;15,00')).toBe(true);
  });

  it('quotes a name and doubles its quotes', () => {
    const csv = buildReportCsv([{ ...row, customerName: 'A "B"; C' }]);

    expect(csv).toContain('"A ""B""; C"');
  });

  it.each(['=1+1', '+1', '-1', '@SUM(A1)', '\tx'])(
    'does not let a name that starts with %j run as a formula',
    (name) => {
      const csv = buildReportCsv([{ ...row, customerName: name }]);

      expect(csv).toContain(`"'${name}"`);
    },
  );
});
