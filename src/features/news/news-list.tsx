import type { NewsItem } from './news-repository';
import { NewsCard } from './news-card';

export function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.slug} className="group relative">
          <NewsCard item={item} />
        </li>
      ))}
    </ul>
  );
}
