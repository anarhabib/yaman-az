import { Link } from '@/i18n/navigation';

type SectionHeadingProps = { title: string; href: string; linkLabel: string };

export function SectionHeading(props: SectionHeadingProps) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-3xl">{props.title}</h2>
      <Link href={props.href} className="text-link">
        {props.linkLabel}
      </Link>
    </div>
  );
}
