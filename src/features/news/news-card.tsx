import { useLocale } from 'next-intl';

import { CardPending } from '@/components/motion/card-pending';
import { IntentLink } from '@/components/motion/intent-link';
import { Card } from '@/components/ui/card';
import type { Locale } from '@/types/tour';
import { formatDate } from '@/utils/format';

import { NewsImage } from './news-image';
import type { NewsItem } from './news-repository';

export function NewsCard({ item }: { item: NewsItem }) {
  const locale = useLocale() as Locale;

  return (
    <Card className="ease-smooth-out h-full gap-3 p-2 transition-transform duration-300 group-hover:-translate-y-1 group-active:scale-99 motion-reduce:transition-none">
      <NewsImage src={item.image} />
      <div className="px-2 pb-2">
        <p className="text-muted-foreground text-sm">
          {formatDate(item.publishedAt, locale)}
        </p>
        <h3 className="mt-1 text-xl">
          <IntentLink
            href={`/xeberler/${item.slug}`}
            className="after:absolute after:inset-0"
          >
            {item.title[locale]}
            <CardPending />
          </IntentLink>
        </h3>
      </div>
    </Card>
  );
}
