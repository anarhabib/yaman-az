import { useTranslations } from 'next-intl';

import { FooterContacts } from './footer-contacts';
import { FooterNav } from './footer-nav';
import { PhotoCredits } from './photo-credits';

export function SiteFooter() {
  const translate = useTranslations('contact');

  return (
    <footer className="mt-20 p-(--frame-inset)">
      <div className="bg-ink overflow-hidden rounded-3xl pt-12 text-white">
        <div className="wrap grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="text-3xl font-medium">Yaman Shop &amp; Travel</p>
            <p className="mt-2 text-white/70">{translate('addressValue')}</p>
          </div>
          <FooterNav />
          <FooterContacts />
        </div>
        <PhotoCredits />
        <div
          aria-hidden
          className="mb-[-0.2em] bg-linear-to-b from-white/20 to-transparent bg-clip-text text-center text-[25vw] leading-none font-bold tracking-tighter text-transparent select-none"
        >
          YAMAN
        </div>
      </div>
    </footer>
  );
}
