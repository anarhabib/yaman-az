import { requirePartner } from '@/features/partner/auth';
import { ReportView } from '@/features/partner/components/report-view';
import { getPartnerText } from '@/features/partner/partner-text.server';
import { readPeriod } from '@/features/partner/report-period';
import { readPartnerReport } from '@/features/partner/report-repository';

export default async function PartnerReportPage({
  searchParams,
}: PageProps<'/partner/report'>) {
  const partnerText = await getPartnerText();
  const { user } = await requirePartner();
  const period = readPeriod(await searchParams);
  const rows = await readPartnerReport(user.id, period);

  return (
    <>
      <h1 className="mb-2 text-3xl">{partnerText.report.title}</h1>
      <p className="text-muted-foreground mb-5">{partnerText.report.text}</p>
      <ReportView
        rows={rows}
        period={period}
        pagePath="/partner/report"
        csvPath="/partner/report/csv"
      />
    </>
  );
}
