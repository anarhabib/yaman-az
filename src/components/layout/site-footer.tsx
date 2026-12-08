import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { FooterContacts } from './footer-contacts';
import { navItems } from './nav-items';
import { PhotoCredits } from './photo-credits';

export function SiteFooter() {
  const translate = useTranslations();

  return (
    <footer className="border-brand bg-surface mt-16 border-t-4 py-10">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-display font-bold">Yaman Shop &amp; Travel</p>
          <p className="text-muted">{translate('contact.addressValue')}</p>
        </div>
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-link">
                {translate(`nav.${item.key}`)}
              </Link>
            </li>
          ))}
        </ul>
        <FooterContacts />
      </div>
      <div className="wrap text-muted mt-8 text-base">
        <p>{translate('footer.sampleNotice')}</p>
        <PhotoCredits />
      </div>
    </footer>
  );
}
