import { useTranslations } from 'next-intl';

import { ArrowLink } from '@/components/common/arrow-link';

export function HeroIntro() {
  const translate = useTranslations('home');

  return (
    <div className="text-white">
      <h1 className="motion-safe:animate-rise text-5xl leading-none md:text-6xl xl:text-[4rem]">
        {translate('title')}
      </h1>
      <p className="motion-safe:animate-rise mt-5 max-w-sm text-lg text-white/85 [animation-delay:80ms]">
        {translate('lead')}
      </p>
      <div className="motion-safe:animate-rise mt-7 [animation-delay:160ms]">
        <ArrowLink href="/turlar">{translate('explore')}</ArrowLink>
      </div>
    </div>
  );
}
