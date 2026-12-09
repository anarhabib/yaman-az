import { PartnerNav } from '@/features/partner/components/partner-nav';
import { requirePartner } from '@/features/partner/auth';

export default async function PartnerPanelLayout({
  children,
}: LayoutProps<'/partner'>) {
  const { partner } = await requirePartner();

  return (
    <>
      <PartnerNav partnerName={partner.name} />
      <main className="wrap max-w-3xl py-6">{children}</main>
    </>
  );
}
