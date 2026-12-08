import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { buildWhatsappLink } from '@/utils/whatsapp-link';

type HeroStatsProps = { tours: number; countries: number };

// Real numbers from the catalogue, never a made-up rating.
export function HeroStats({ tours, countries }: HeroStatsProps) {
  const translate = useTranslations();

  return (
    <div className="glass motion-safe:animate-rise rounded-3xl p-5 [animation-delay:320ms] lg:max-w-72 lg:self-end lg:justify-self-end">
      <p className="flex items-baseline gap-3">
        <span className="text-5xl font-medium tabular-nums">{tours}</span>
        <span>{translate('home.statsLabel', { count: tours })}</span>
      </p>
      <p className="mt-2 mb-4 text-sm text-white/85">
        {translate('home.statsText', { countries })}
      </p>
      <Button asChild variant="secondary">
        <a href={buildWhatsappLink(translate('contact.greeting'))}>
          {translate('contact.whatsapp')}
        </a>
      </Button>
    </div>
  );
}
