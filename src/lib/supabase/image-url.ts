import { getSupabaseEnv } from './env';

export const imageBucket = 'tour-images';

export function getImageUrl(path: string): string {
  const { url } = getSupabaseEnv();

  return `${url}/storage/v1/object/public/${imageBucket}/${path}`;
}
