insert into storage.buckets
  (id, name, public, file_size_limit, allowed_mime_types)
values ('tour-images', 'tour-images', true, 5242880,
  array['image/jpeg', 'image/png', 'image/webp']);

-- Files are public to read by URL; only staff may add, change or remove them.
create policy tour_images_staff on storage.objects for all to authenticated
using (bucket_id = 'tour-images' and private.is_staff())
with check (bucket_id = 'tour-images' and private.is_staff());
