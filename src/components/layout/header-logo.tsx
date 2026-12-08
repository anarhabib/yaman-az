import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

export function HeaderLogo() {
  const translate = useTranslations('nav');

  return (
    <Link href="/" prefetch aria-label={translate('home')} className="shrink-0">
      {/* White version of the logo for the dark glass. */}
      <Image
        src="/brand/logo.png"
        alt="Yaman Shop & Travel"
        width={77}
        height={48}
        loading="eager"
        className="brightness-0 invert"
      />
    </Link>
  );
}
