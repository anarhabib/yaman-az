import Link from 'next/link';

export type ListItem = {
  id: string;
  title: string;
  status: string;
  note?: string;
};

type ContentListProps = {
  heading: string;
  basePath: string;
  items: ListItem[];
};

export function ContentList({ heading, basePath, items }: ContentListProps) {
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">{heading}</h1>
        <Link href={`${basePath}/yeni`} className="button-primary">
          Yeni əlavə et
        </Link>
      </div>
      <ul className="divide-line border-line divide-y rounded-xl border">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-1"
          >
            <Link href={`${basePath}/${item.id}`} className="text-link">
              {item.title}
            </Link>
            <span className="text-muted text-base">
              {item.status === 'published' ? 'Dərc edilib' : 'Qaralama'}
              {item.note ? ` · ${item.note}` : ''}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
