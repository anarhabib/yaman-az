import Image from 'next/image';

export function TourCardImage({
  file,
  badge,
}: {
  file: string;
  badge: string;
}) {
  return (
    <div className="relative aspect-4/3 overflow-hidden">
      <Image
        src={`/photos/${file}`}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none"
      />
      <span className="absolute top-3 left-3 rounded-md bg-white px-2 py-1 text-base font-semibold">
        {badge}
      </span>
    </div>
  );
}
