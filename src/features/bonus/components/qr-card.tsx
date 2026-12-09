import { useTranslations } from 'next-intl';

import { QrImage } from './qr-image';
import { RenewQrButton } from './renew-qr-button';

// The code holds a link with the random token and nothing else.
export function QrCard({ link }: { link: string }) {
  const translate = useTranslations('bonus.qr');

  return (
    <section className="flex flex-col items-start gap-3">
      <h2 className="text-xl">{translate('title')}</h2>
      <p className="text-muted-foreground">{translate('text')}</p>
      <QrImage text={link} label={translate('alt')} />
      <p className="text-muted-foreground text-sm">{translate('renewText')}</p>
      <RenewQrButton />
    </section>
  );
}
