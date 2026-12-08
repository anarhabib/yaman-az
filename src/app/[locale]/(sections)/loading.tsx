import { useTranslations } from 'next-intl';

import { PageLoading } from '@/components/motion/page-loading';

/*
 * Only the list pages share this. The tour and article pages stay outside,
 * because a loading boundary would turn their "not found" into a 200.
 */
export default function Loading() {
  const translate = useTranslations('nav');

  return <PageLoading label={translate('loading')} />;
}
