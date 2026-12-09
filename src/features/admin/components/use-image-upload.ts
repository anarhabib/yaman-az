'use client';

import { useState } from 'react';

import { createClientInBrowser } from '@/lib/supabase/browser-client';
import { imageBucket } from '@/lib/supabase/image-url';

import { useAdminText } from '../admin-text';

// The file goes straight to storage with the signed-in user's own rights.
async function upload(file: File): Promise<string> {
  const extension = file.type.split('/')[1];
  const path = `uploads/${crypto.randomUUID()}.${extension}`;
  const { error } = await createClientInBrowser()
    .storage.from(imageBucket)
    .upload(path, file);
  if (error) throw error;

  return path;
}

export function useImageUpload(initial: string[], isSingle: boolean) {
  const adminText = useAdminText();
  const [paths, setPaths] = useState(initial);
  const [isUploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function add(files: File[]) {
    setUploading(true);
    setError('');
    try {
      const added = await Promise.all(files.map(upload));
      setPaths((current) => (isSingle ? added : [...current, ...added]));
    } catch {
      setError(adminText.images.failed);
    }
    setUploading(false);
  }

  const remove = (path: string) =>
    setPaths((current) => current.filter((item) => item !== path));

  return { paths, isUploading, error, add, remove };
}
