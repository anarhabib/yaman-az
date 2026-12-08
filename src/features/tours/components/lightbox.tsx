'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

type LightboxProps = {
  image?: string;
  title: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function Lightbox(props: LightboxProps) {
  const translate = useTranslations('tour');

  return (
    <Dialog open={props.isOpen} onOpenChange={props.onOpenChange}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="rounded-3xl p-2 sm:max-w-[min(60rem,94vw)]"
      >
        <div className="flex items-center justify-between gap-3 pl-3">
          <DialogTitle>{props.title}</DialogTitle>
          <DialogClose asChild>
            <Button variant="outline">{translate('close')}</Button>
          </DialogClose>
        </div>
        {props.image && (
          <Image
            src={props.image}
            alt={props.title}
            width={960}
            height={640}
            className="max-h-[75svh] w-full rounded-2xl object-contain"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
