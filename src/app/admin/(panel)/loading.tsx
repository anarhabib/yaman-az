import { useAdminText } from '@/features/admin/admin-text';
import { PageLoading } from '@/components/motion/page-loading';

export default function Loading() {
  const adminText = useAdminText();

  return <PageLoading label={adminText.common.loading} />;
}
