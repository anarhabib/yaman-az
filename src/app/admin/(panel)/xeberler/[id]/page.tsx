import { saveNews } from '@/features/admin/actions/content';
import { ArticleTexts } from '@/features/admin/components/article-texts';
import { DeleteButton } from '@/features/admin/components/delete-button';
import { EditForm } from '@/features/admin/components/edit-form';
import { ImageUploader } from '@/features/admin/components/image-uploader';

import { loadNews } from './load-news';
import { NewsBasics } from './news-basics';

export default async function EditNewsPage({
  params,
}: PageProps<'/admin/xeberler/[id]'>) {
  const item = await loadNews((await params).id);

  return (
    <>
      <h1 className="mb-5 text-3xl">
        {item ? 'Xəbəri redaktə et' : 'Yeni xəbər'}
      </h1>
      <EditForm action={saveNews}>
        <input type="hidden" name="id" value={item?.id ?? ''} />
        <NewsBasics item={item} />
        <ArticleTexts
          translations={item?.news_translations ?? []}
          titleLabel="Başlıq"
          bodyLabel="Mətn"
        />
        <ImageUploader
          initial={item?.image_path ? [item.image_path] : []}
          isSingle
        />
      </EditForm>
      {item && (
        <div className="mt-8">
          <DeleteButton table="news" id={item.id} />
        </div>
      )}
    </>
  );
}
