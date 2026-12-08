import { requireStaff } from '@/features/admin/auth';
import { AdminNav } from '@/features/admin/components/admin-nav';

export default async function PanelLayout({ children }: LayoutProps<'/admin'>) {
  const { role } = await requireStaff();

  return (
    <>
      <AdminNav isAdmin={role === 'admin'} />
      <main className="wrap max-w-5xl py-6">{children}</main>
    </>
  );
}
