import { formatDateTime } from '@/utils/format';

import type { PartnerText } from './partner-text';
import type { ReportRow } from './report';

// A spreadsheet runs a cell that begins with one of these as a formula, and
// the customer's name is typed by the customer.
const formulaStarts = ['=', '+', '-', '@', '\t', '\r'];

function textCell(value: string) {
  const safe = formulaStarts.some((start) => value.startsWith(start))
    ? `'${value}`
    : value;

  return `"${safe.replaceAll('"', '""')}"`;
}

// Azerbaijani spreadsheets expect a decimal comma and a semicolon between
// cells.
function numberCell(value: number) {
  return value.toFixed(2).replace('.', ',');
}

function rowCells(row: ReportRow, locale: string) {
  return [
    textCell(formatDateTime(row.confirmedAt, locale)),
    textCell(row.customerName),
    numberCell(row.amount),
    numberCell(row.percent),
    numberCell(row.reimbursement),
  ];
}

const byteOrderMark = '\uFEFF';

// The mark tells Excel that the file is UTF-8, so ə, ş and ğ stay whole.
export function buildReportCsv(
  rows: ReportRow[],
  text: PartnerText['report'],
  locale: string,
) {
  const head = [
    text.time,
    text.customer,
    text.amount,
    text.percent,
    text.reimbursement,
  ].map(textCell);
  const lines = [head, ...rows.map((row) => rowCells(row, locale))].map(
    (cells) => cells.join(';'),
  );

  return `${byteOrderMark}${lines.join('\r\n')}\r\n`;
}

export function csvResponse(
  rows: ReportRow[],
  fileName: string,
  text: PartnerText['report'],
  locale: string,
) {
  return new Response(buildReportCsv(rows, text, locale), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Cache-Control': 'no-store',
    },
  });
}
