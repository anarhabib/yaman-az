export type ReportRow = {
  confirmedAt: string;
  customerName: string;
  amount: number;
  percent: number;
  reimbursement: number;
};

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
