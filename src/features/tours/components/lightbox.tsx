'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { type MouseEvent, useEffect, useRef } from 'react';

type LightboxProps = {
  image: string | null;
  title: string;
  onClose: () => void;
};

// Safari has no closedby="any", so close on a backdrop click ourselves.
function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close();
}

export function Lightbox({ image, title, onClose }: LightboxProps) {
  const translate = useTranslations('tour');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (image) dialogRef.current?.showModal();
  }, [image]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onClick={closeOnBackdrop}
      {...{ closedby: 'any' }}
      className="m-auto w-[min(60rem,94vw)] rounded-xl backdrop:bg-black/80"
    >
      <form method="dialog" className="flex justify-end p-2">
        <button className="button-secondary">{translate('close')}</button>
      </form>
      {image && (
        <Image
          src={`/photos/${image}`}
          alt={title}
          width={960}
          height={640}
          className="h-auto w-full"
        />
      )}
    </dialog>
  );
}
