'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

type ThumbnailProps = {
  file: string;
  label: string;
  isFirst: boolean;
  onOpen: () => void;
};

export function GalleryThumbnail(props: ThumbnailProps) {
  const translate = useTranslations('tour');

  return (
    <button
      type="button"
      onClick={props.onOpen}
      aria-label={`${translate('openPhoto')}: ${props.label}`}
      className="relative block aspect-3/2 w-full cursor-zoom-in overflow-hidden rounded-xl"
    >
      <Image
        src={`/photos/${props.file}`}
        alt=""
        fill
        sizes="(min-width: 1024px) 66vw, 100vw"
        loading={props.isFirst ? 'eager' : 'lazy'}
        className="object-cover"
      />
    </button>
  );
}
