import { MapPin, Star } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge';
import type { Tour } from '@/types/tour';
import { getCountryName } from '@/utils/country-name';

export function PhotoBadges({ tour }: { tour: Tour }) {
  const locale = useLocale();
  const translate = useTranslations('tours');

  return (
    <div className="absolute inset-x-2 bottom-2 flex flex-wrap justify-between gap-1">
      <Badge variant="glass">
        <Star />
        {translate('stars', { count: tour.hotelStars })}
      </Badge>
      <Badge variant="glass">
        <MapPin />
        {getCountryName(tour.countryCode, locale)}
      </Badge>
    </div>
  );
}
