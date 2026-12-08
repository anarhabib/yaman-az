'use client';

import Image from 'next/image';

import { getImageUrl } from '@/lib/supabase/image-url';

type PreviewProps = { path: string; onRemove: () => void };

export function ImagePreview({ path, onRemove }: PreviewProps) {
  return (
    <div className="flex flex-col items-center">
      <input type="hidden" name="image" value={path} />
      <Image
        src={getImageUrl(path)}
        alt=""
        width={160}
        height={107}
        className="h-27 w-40 rounded-lg object-cover"
      />
      <button type="button" onClick={onRemove} className="text-link">
        Çıxar
      </button>
    </div>
  );
}
