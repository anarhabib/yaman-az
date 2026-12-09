import { Card, CardContent } from '@/components/ui/card';
import { getPanelLocale } from '@/features/panel/panel-locale.server';
import { requirePartner } from '@/features/partner/auth';
import { NewRequest } from '@/features/partner/components/new-request';
import { OpenRequestsList } from '@/features/partner/components/open-requests-list';
import { readQrToken } from '@/features/partner/qr-token';
import { readOpenRequests } from '@/features/partner/open-requests';
import { getPartnerText } from '@/features/partner/partner-text.server';

export default async function PartnerPage({
  searchParams,
}: PageProps<'/partner'>) {
  const partnerText = await getPartnerText();
  const { user } = await requirePartner();
  const { code } = await searchParams;
  const initialCode = typeof code === 'string' ? readQrToken(code) : '';
  const requests = await readOpenRequests(user.id, await getPanelLocale());

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <h1 className="text-3xl">{partnerText.scan.title}</h1>
          <NewRequest initialCode={initialCode} />
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <OpenRequestsList requests={requests} />
        </CardContent>
      </Card>
    </div>
  );
}
