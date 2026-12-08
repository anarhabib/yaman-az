import Image from 'next/image';
import { ViewTransition } from 'react';

type HeroPhotoProps = { src: string; transitionName?: string };

// The photograph and the shade that keeps white text readable on it.
export function HeroPhoto({ src, transitionName }: HeroPhotoProps) {
  const photo = (
    <Image
      src={src}
      alt=""
      fill
      preload
      sizes="100vw"
      className="-z-20 object-cover"
    />
  );

  return (
    <>
      {transitionName ? (
        <ViewTransition name={transitionName} share="auto" default="none">
          {photo}
        </ViewTransition>
      ) : (
        photo
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/65 via-black/10 to-black/5" />
    </>
  );
}
