'use client';

import { useState } from 'react';

import { GalleryThumbnail } from './gallery-thumbnail';
import { Lightbox } from './lightbox';

type GalleryProps = { images: string[]; title: string };

export function Gallery({ images, title }: GalleryProps) {
  const [image, setImage] = useState(images[0]);
  // Kept apart from the image, so the dialog can fade out with its photo.
  const [isOpen, setIsOpen] = useState(false);
  const open = (next: string) => {
    setImage(next);
    setIsOpen(true);
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((file, index) => (
          <li key={file}>
            <GalleryThumbnail
              file={file}
              label={`${title} ${index + 1}`}
              onOpen={() => open(file)}
            />
          </li>
        ))}
      </ul>
      <Lightbox
        image={image}
        title={title}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
      />
    </>
  );
}
