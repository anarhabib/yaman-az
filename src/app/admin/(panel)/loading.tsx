import { adminText } from '@/features/admin/admin-text';
import { PageLoading } from '@/components/motion/page-loading';

export default function Loading() {
  return <PageLoading label={adminText.common.loading} />;
}
