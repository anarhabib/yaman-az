import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

type SectionHeadingProps = { title: string; href: string; linkLabel: string };

export function SectionHeading(props: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <h2 className="text-3xl md:text-5xl">{props.title}</h2>
      <Button asChild variant="outline">
        <Link href={props.href}>
          {props.linkLabel}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
