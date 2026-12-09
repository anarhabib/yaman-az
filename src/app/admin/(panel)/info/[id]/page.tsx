import { getAdminText } from '@/features/admin/admin-text.server';
import { saveInfoPage } from '@/features/admin/actions/content';
import { ArticleTexts } from '@/features/admin/components/article-texts';
import { DeleteButton } from '@/features/admin/components/delete-button';
import { EditForm } from '@/features/admin/components/edit-form';

import { InfoBasics } from './info-basics';
import { loadInfoPage } from './load-info';

export default async function EditInfoPage({
  params,
}: PageProps<'/admin/info/[id]'>) {
  const adminText = await getAdminText();
  const page = await loadInfoPage((await params).id);

  return (
    <>
      <h1 className="mb-5 text-3xl">
        {page ? adminText.info.edit : adminText.info.create}
      </h1>
      <EditForm action={saveInfoPage}>
        <input type="hidden" name="id" value={page?.id ?? ''} />
        <InfoBasics page={page} />
        <ArticleTexts
          translations={page?.info_page_translations ?? []}
          titleLabel={adminText.info.question}
          bodyLabel={adminText.info.answer}
        />
      </EditForm>
      {page && (
        <div className="mt-8">
          <DeleteButton table="info_pages" id={page.id} />
        </div>
      )}
    </>
  );
}
