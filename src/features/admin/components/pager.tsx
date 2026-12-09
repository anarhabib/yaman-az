import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { useAdminText } from '../admin-text';

type PagerProps = {
  path: string;
  query: Record<string, string>;
  page: number;
  hasNext: boolean;
};

export function Pager({ path, query, page, hasNext }: PagerProps) {
  const adminText = useAdminText();
  const hrefFor = (target: number) =>
    `${path}?${new URLSearchParams({ ...query, page: String(target) })}`;

  return (
    <div className="mt-4 flex justify-between gap-3">
      {page > 1 && (
        <Button asChild variant="secondary">
          <Link href={hrefFor(page - 1)}>{adminText.common.previous}</Link>
        </Button>
      )}
      {hasNext && (
        <Button asChild variant="secondary" className="ml-auto">
          <Link href={hrefFor(page + 1)}>{adminText.common.next}</Link>
        </Button>
      )}
    </div>
  );
}
