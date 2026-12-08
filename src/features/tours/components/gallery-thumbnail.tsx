'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

type ThumbnailProps = { file: string; label: string; onOpen: () => void };

export function GalleryThumbnail(props: ThumbnailProps) {
  const translate = useTranslations('tour');

  return (
    <button
      type="button"
      onClick={props.onOpen}
      aria-label={`${translate('openPhoto')}: ${props.label}`}
      className="group ease-smooth-out relative block aspect-3/2 w-full cursor-zoom-in overflow-hidden rounded-2xl transition-transform duration-200 active:scale-98"
    >
      <Image
        src={props.file}
        alt=""
        fill
        sizes="(min-width: 1024px) 22vw, 50vw"
        className="ease-smooth-out object-cover transition-transform duration-500 group-hover:scale-103 motion-reduce:transition-none"
      />
    </button>
  );
}
