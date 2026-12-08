import type { ReactNode } from 'react';

import { PageHero } from '@/components/common/page-hero';
import { Card, CardContent } from '@/components/ui/card';

type AccountPageProps = { title: string; children: ReactNode };

export function AccountPage({ title, children }: AccountPageProps) {
  return (
    <>
      <PageHero title={title} image="/photos/baku.jpg" />
      <div className="wrap mt-6">
        <Card className="mx-auto max-w-lg">
          <CardContent className="flex flex-col gap-5">{children}</CardContent>
        </Card>
      </div>
    </>
  );
}
