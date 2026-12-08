import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const translate = useTranslations();

  return (
    <div className="wrap max-w-3xl pt-8">
      <h1 className="mb-3 text-4xl">{translate('notFound.title')}</h1>
      <p className="text-muted mb-5">{translate('notFound.text')}</p>
      <Link href="/turlar" className="button-primary">
        {translate('nav.tours')}
      </Link>
    </div>
  );
}
