'use client';

import { Input } from '@/components/ui/input';

import { useAdminText } from '../admin-text';
import { ImagePreview } from './image-preview';
import { useImageUpload } from './use-image-upload';

type UploaderProps = { initial: string[]; isSingle?: boolean };

function PreviewList({
  images,
}: {
  images: ReturnType<typeof useImageUpload>;
}) {
  return (
    <ul className="flex flex-wrap gap-3">
      {images.paths.map((path) => (
        <li key={path}>
          <ImagePreview path={path} onRemove={() => images.remove(path)} />
        </li>
      ))}
    </ul>
  );
}

export function ImageUploader({ initial, isSingle = false }: UploaderProps) {
  const adminText = useAdminText();
  const images = useImageUpload(initial, isSingle);

  return (
    <fieldset
      data-uploading={images.isUploading}
      className="flex flex-col gap-3"
    >
      <legend className="mb-2 text-xl font-semibold">
        {adminText.images.title}
      </legend>
      <PreviewList images={images} />
      <Input
        type="file"
        aria-label={adminText.images.upload}
        accept="image/jpeg,image/png,image/webp"
        multiple={!isSingle}
        onChange={(event) => images.add([...(event.target.files ?? [])])}
      />
      <p role="status">
        {images.isUploading ? adminText.common.loading : images.error}
      </p>
    </fieldset>
  );
}
