import { Plus } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Table, TableBody } from '@/components/ui/table';

import { useAdminText } from '../admin-text';
import { ContentRow, type ListItem } from './content-row';

type ContentListProps = {
  heading: string;
  basePath: string;
  items: ListItem[];
};

export function ContentList({ heading, basePath, items }: ContentListProps) {
  const adminText = useAdminText();

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">{heading}</h1>
        <Button asChild>
          <Link href={`${basePath}/new`}>
            <Plus />
            {adminText.common.addNew}
          </Link>
        </Button>
      </div>
      <Card className="py-2">
        <Table className="text-base">
          <TableBody>
            {items.map((item) => (
              <ContentRow key={item.id} basePath={basePath} item={item} />
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
