'use client';

import { useState } from 'react';

import { GalleryThumbnail } from './gallery-thumbnail';
import { Lightbox } from './lightbox';

export function Gallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [openImage, setOpenImage] = useState<string | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2">
        {images.map((image, index) => (
          <li key={image} className={index === 0 ? 'col-span-2' : ''}>
            <GalleryThumbnail
              file={image}
              label={`${title} ${index + 1}`}
              isFirst={index === 0}
              onOpen={() => setOpenImage(image)}
            />
          </li>
        ))}
      </ul>
      <Lightbox
        image={openImage}
        title={title}
        onClose={() => setOpenImage(null)}
      />
    </>
  );
}
