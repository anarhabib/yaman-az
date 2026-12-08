import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

import { SearchSubmit } from './search-submit';

export function SearchActions() {
  const translate = useTranslations('search');

  return (
    <>
      <SearchSubmit label={translate('submit')} />
      <Button
        asChild
        variant="ghost"
        className="col-span-2 self-end sm:col-span-1"
      >
        <Link href="/turlar">{translate('reset')}</Link>
      </Button>
    </>
  );
}
