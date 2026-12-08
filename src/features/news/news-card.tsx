import Image from 'next/image';
import { useLocale } from 'next-intl';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/types/tour';
import { formatDate } from '@/utils/format';

import type { NewsItem } from './news-repository';

export function NewsCard({ item }: { item: NewsItem }) {
  const locale = useLocale() as Locale;

  return (
    <>
      <div className="bg-surface relative aspect-3/2 overflow-hidden rounded-xl">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none"
          />
        )}
      </div>
      <p className="text-muted mt-3 text-base">
        {formatDate(item.publishedAt, locale)}
      </p>
      <h3 className="text-xl">
        <Link
          href={`/xeberler/${item.slug}`}
          className="after:absolute after:inset-0"
        >
          {item.title[locale]}
        </Link>
      </h3>
    </>
  );
}
