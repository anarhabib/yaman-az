import Link from 'next/link';

import { Card, CardContent } from '@/components/ui/card';
import { useAdminText } from '@/features/admin/admin-text';
import { getAdminText } from '@/features/admin/admin-text.server';
import { ReportView } from '@/features/partner/components/report-view';
import { readPeriod } from '@/features/partner/report-period';
import { readAdminReport } from '@/features/partner/report-repository';

import { PartnerForm } from '../partner-form';
import { AddWorkerForm } from './add-worker-form';
import { loadPartner } from './load-partner';
import { WorkerList, type Worker } from './worker-list';

function Workers({
  partnerId,
  workers,
}: {
  partnerId: string;
  workers: Worker[];
}) {
  const text = useAdminText().partners;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl">{text.workers.title}</h2>
      <p className="text-muted-foreground">{text.workers.text}</p>
      <WorkerList partnerId={partnerId} workers={workers} />
      <AddWorkerForm partnerId={partnerId} />
    </section>
  );
}

function Header({ name }: { name: string }) {
  const text = useAdminText().partners;

  return (
    <div>
      <Link href="/admin/partners" className="inline-block py-3 underline">
        {text.back}
      </Link>
      <h1 className="text-3xl">{name}</h1>
    </div>
  );
}

type PartnerReportProps = {
  partnerId: string;
  rows: Awaited<ReturnType<typeof readAdminReport>>;
  period: ReturnType<typeof readPeriod>;
};

function PartnerReport({ partnerId, rows, period }: PartnerReportProps) {
  const text = useAdminText().partners;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl">{text.report.title}</h2>
      <ReportView
        rows={rows}
        period={period}
        pagePath={`/admin/partners/${partnerId}`}
        csvPath={`/admin/partners/${partnerId}/csv`}
      />
    </section>
  );
}

export default async function PartnerPage({
  params,
  searchParams,
}: PageProps<'/admin/partners/[id]'>) {
  const text = (await getAdminText()).partners;
  const loaded = await loadPartner((await params).id);
  if (!loaded) return <p>{text.adminOnly}</p>;

  const { partner, workers, adminId } = loaded;
  const period = readPeriod(await searchParams);
  const rows = await readAdminReport(partner.id, adminId, period);

  return (
    <div className="flex flex-col gap-6">
      <Header name={partner.name} />
      <Card>
        <CardContent>
          <PartnerForm partner={partner} />
        </CardContent>
      </Card>
      <Workers partnerId={partner.id} workers={workers} />
      <PartnerReport partnerId={partner.id} rows={rows} period={period} />
    </div>
  );
}
