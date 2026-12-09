import { getAdminText } from '@/features/admin/admin-text.server';
import { saveTour } from '@/features/admin/actions/content';
import { DeleteButton } from '@/features/admin/components/delete-button';
import { DepartureEditor } from '@/features/admin/components/departure-editor';
import { EditForm } from '@/features/admin/components/edit-form';
import { ImageUploader } from '@/features/admin/components/image-uploader';

import { loadTourForm } from './load-tour';
import { TourBasics } from './tour-basics';
import { TourTexts } from './tour-texts';

export default async function EditTourPage({
  params,
}: PageProps<'/admin/tours/[id]'>) {
  const adminText = await getAdminText();
  const { tour, countries } = await loadTourForm((await params).id);

  return (
    <>
      <h1 className="mb-5 text-3xl">
        {tour ? adminText.tour.edit : adminText.tour.create}
      </h1>
      <EditForm action={saveTour}>
        <input type="hidden" name="id" value={tour?.id ?? ''} />
        <TourBasics tour={tour} countries={countries} />
        <TourTexts translations={tour?.tour_translations ?? []} />
        <DepartureEditor initial={tour?.tour_departures ?? []} />
        <ImageUploader
          initial={tour?.tour_images.map((image) => image.path) ?? []}
        />
      </EditForm>
      {tour && (
        <div className="mt-8">
          <DeleteButton table="tours" id={tour.id} />
        </div>
      )}
    </>
  );
}
