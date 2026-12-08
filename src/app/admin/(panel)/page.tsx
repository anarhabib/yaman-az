import { requireStaff } from '@/features/admin/auth';

export default async function DashboardPage() {
  const { user } = await requireStaff();

  return (
    <>
      <h1 className="mb-3 text-3xl">Xoş gəldiniz</h1>
      <p className="text-muted">
        {user.email} kimi daxil olmusunuz. Bölməni yuxarıdan seçin.
      </p>
    </>
  );
}
