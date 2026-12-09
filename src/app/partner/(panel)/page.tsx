import { Card, CardContent } from '@/components/ui/card';
import { requirePartner } from '@/features/partner/auth';
import { NewRequest } from '@/features/partner/components/new-request';
import { OpenRequestsList } from '@/features/partner/components/open-requests-list';
import { readOpenRequests } from '@/features/partner/open-requests';
import { partnerText } from '@/features/partner/partner-text';

export default async function PartnerPage() {
  const { user } = await requirePartner();
  const requests = await readOpenRequests(user.id);

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <h1 className="text-3xl">{partnerText.scan.title}</h1>
          <NewRequest />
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
