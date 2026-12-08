import Image from 'next/image';

export function TourCardImage({ src }: { src?: string }) {
  return (
    <div className="bg-surface relative aspect-4/3 overflow-hidden">
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none"
        />
      )}
    </div>
  );
}
