import { getBakuToday } from '@/utils/baku-date';

export type ReportRow = {
  confirmedAt: string;
  customerName: string;
  amount: number;
  percent: number;
  reimbursement: number;
};

const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;

// "2026-12", the month that counts now in Baku.
export function currentMonth(now: Date = new Date()) {
  return getBakuToday(now).slice(0, 7);
}

// A month from the address, or this month when the address is wrong.
export function readMonth(value: string | string[] | undefined) {
  return typeof value === 'string' && monthPattern.test(value)
    ? value
    : currentMonth();
}

export function shiftMonth(month: string, step: number) {
  const [year, number] = month.split('-').map(Number);
  const index = year * 12 + (number - 1) + step;
  const shiftedMonth = String((index % 12) + 1).padStart(2, '0');

  return `${Math.floor(index / 12)}-${shiftedMonth}`;
}

// The first day, which the report functions take.
export function monthStart(month: string) {
  return `${month}-01`;
}

export function monthTitle(month: string) {
  return new Intl.DateTimeFormat('az', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01T00:00:00Z`));
}

type ReportRecord = {
  confirmed_at: string;
  customer_name: string;
  amount: number;
  reimbursement_percent: number;
  reimbursement: number;
};

export function toReportRows(records: ReportRecord[]): ReportRow[] {
  return records.map((record) => ({
    confirmedAt: record.confirmed_at,
    customerName: record.customer_name,
    amount: record.amount,
    percent: record.reimbursement_percent,
    reimbursement: record.reimbursement,
  }));
}

// Added in qəpik, so that 0.1 + 0.2 cannot drift.
export function sumReport(rows: ReportRow[]) {
  const cents = (value: number) => Math.round(value * 100);

  return {
    count: rows.length,
    amount: rows.reduce((sum, row) => sum + cents(row.amount), 0) / 100,
    reimbursement:
      rows.reduce((sum, row) => sum + cents(row.reimbursement), 0) / 100,
  };
}
