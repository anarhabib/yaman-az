import Image from 'next/image';

export function NewsImage({ src }: { src: string | null }) {
  return (
    <div className="bg-muted relative aspect-3/2 overflow-hidden rounded-2xl">
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="ease-smooth-out object-cover transition-transform duration-500 group-hover:scale-103 motion-reduce:transition-none"
        />
      )}
    </div>
  );
}
