import { requirePartner } from '@/features/partner/auth';
import { ReportView } from '@/features/partner/components/report-view';
import { partnerText } from '@/features/partner/partner-text';
import { readMonth } from '@/features/partner/report';
import { readPartnerReport } from '@/features/partner/report-repository';

export default async function PartnerReportPage({
  searchParams,
}: PageProps<'/partner/report'>) {
  const { user } = await requirePartner();
  const month = readMonth((await searchParams).month);
  const rows = await readPartnerReport(user.id, month);

  return (
    <>
      <h1 className="mb-2 text-3xl">{partnerText.report.title}</h1>
      <p className="text-muted-foreground mb-5">{partnerText.report.text}</p>
      <ReportView
        rows={rows}
        month={month}
        pagePath="/partner/report"
        csvPath="/partner/report/csv"
      />
    </>
  );
}
