import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { TableCell, TableRow } from '@/components/ui/table';

import { useAdminText } from '../admin-text';

export type ListItem = {
  id: string;
  title: string;
  status: string;
  note?: string;
};

type ContentRowProps = { basePath: string; item: ListItem };

export function ContentRow({ basePath, item }: ContentRowProps) {
  const adminText = useAdminText();
  const isPublished = item.status === 'published';

  return (
    <TableRow>
      <TableCell className="px-5 py-3 whitespace-normal">
        <Link
          href={`${basePath}/${item.id}`}
          className="font-medium hover:underline"
        >
          {item.title}
        </Link>
        {item.note && (
          <p className="text-muted-foreground text-sm">{item.note}</p>
        )}
      </TableCell>
      <TableCell className="px-5 text-right">
        <Badge variant={isPublished ? 'default' : 'secondary'}>
          {isPublished ? adminText.status.published : adminText.status.draft}
        </Badge>
      </TableCell>
    </TableRow>
  );
}
