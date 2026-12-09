'use client';

import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { getImageUrl } from '@/lib/supabase/image-url';

import { useAdminText } from '../admin-text';

type PreviewProps = { path: string; onRemove: () => void };

export function ImagePreview({ path, onRemove }: PreviewProps) {
  const adminText = useAdminText();

  return (
    <div className="animate-in fade-in-0 zoom-in-95 flex flex-col items-center gap-1 duration-300 motion-reduce:animate-none">
      <input type="hidden" name="image" value={path} />
      <Image
        src={getImageUrl(path)}
        alt=""
        width={160}
        height={107}
        className="h-27 w-40 rounded-xl object-cover"
      />
      <Button type="button" variant="ghost" onClick={onRemove}>
        {adminText.images.remove}
      </Button>
    </div>
  );
}
