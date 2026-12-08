import { useTranslations } from 'next-intl';

import credits from '@/config/photo-credits.json';

export function PhotoCredits() {
  const translate = useTranslations('footer');

  return (
    <details>
      <summary className="min-h-11 cursor-pointer content-center">
        {translate('photos')}
      </summary>
      <ul className="columns-1 gap-6 sm:columns-2">
        {credits.map((credit) => (
          <li key={credit.file}>
            <a href={credit.page} className="underline">
              {credit.author}
            </a>
            ,{' '}
            <a href={credit.licenceUrl} className="underline">
              {credit.licence}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
