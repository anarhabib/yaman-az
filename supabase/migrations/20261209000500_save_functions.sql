-- Each save is one transaction. "security invoker" keeps RLS in force.
create function private.require_staff() returns void
language plpgsql set search_path = '' as $$
begin
  if not private.is_staff() then
    raise exception 'staff only' using errcode = '42501';
  end if;
end
$$;

create function public.save_tour(payload jsonb) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  target uuid := coalesce((payload ->> 'id')::uuid, gen_random_uuid());
begin
  perform private.require_staff();

  insert into public.tours (id, slug, country_code, hotel_name, hotel_stars,
    status, is_featured)
  values (target, payload ->> 'slug', payload ->> 'country_code',
    payload ->> 'hotel_name', (payload ->> 'hotel_stars')::smallint,
    payload ->> 'status', (payload ->> 'is_featured')::boolean)
  on conflict (id) do update set
    slug = excluded.slug, country_code = excluded.country_code,
    hotel_name = excluded.hotel_name, hotel_stars = excluded.hotel_stars,
    status = excluded.status, is_featured = excluded.is_featured;

  delete from public.tour_translations where tour_id = target;
  insert into public.tour_translations
  select target, r.locale, r.title, r.summary, r.included, r.excluded
  from jsonb_populate_recordset(
    null::public.tour_translations, payload -> 'translations') r;

  -- Departures keep their ids, because orders will point at them.
  delete from public.tour_departures
  where tour_id = target and id not in (
    select (item ->> 'id')::uuid
    from jsonb_array_elements(payload -> 'departures') item
    where item ->> 'id' is not null);

  insert into public.tour_departures
    (id, tour_id, start_date, end_date, price, currency)
  select coalesce(r.id, gen_random_uuid()), target, r.start_date, r.end_date,
    r.price, r.currency
  from jsonb_populate_recordset(
    null::public.tour_departures, payload -> 'departures') r
  on conflict (id) do update set
    start_date = excluded.start_date, end_date = excluded.end_date,
    price = excluded.price, currency = excluded.currency
  where tour_departures.tour_id = target;

  delete from public.tour_images where tour_id = target;
  insert into public.tour_images (tour_id, path, sort_order)
  select target, image.path, image.position - 1
  from jsonb_array_elements_text(payload -> 'images')
    with ordinality as image(path, position);

  return target;
end
$$;

create function public.save_news(payload jsonb) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  target uuid := coalesce((payload ->> 'id')::uuid, gen_random_uuid());
begin
  perform private.require_staff();

  insert into public.news (id, slug, image_path, published_at, status)
  values (target, payload ->> 'slug', payload ->> 'image_path',
    (payload ->> 'published_at')::date, payload ->> 'status')
  on conflict (id) do update set
    slug = excluded.slug, image_path = excluded.image_path,
    published_at = excluded.published_at, status = excluded.status;

  delete from public.news_translations where news_id = target;
  insert into public.news_translations
  select target, r.locale, r.title, r.body
  from jsonb_populate_recordset(
    null::public.news_translations, payload -> 'translations') r;

  return target;
end
$$;

create function public.save_info_page(payload jsonb) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  target uuid := coalesce((payload ->> 'id')::uuid, gen_random_uuid());
begin
  perform private.require_staff();

  insert into public.info_pages (id, slug, sort_order, status)
  values (target, payload ->> 'slug', (payload ->> 'sort_order')::smallint,
    payload ->> 'status')
  on conflict (id) do update set
    slug = excluded.slug, sort_order = excluded.sort_order,
    status = excluded.status;

  delete from public.info_page_translations where page_id = target;
  insert into public.info_page_translations
  select target, r.locale, r.title, r.body
  from jsonb_populate_recordset(
    null::public.info_page_translations, payload -> 'translations') r;

  return target;
end
$$;

revoke execute on function public.save_tour(jsonb), public.save_news(jsonb),
  public.save_info_page(jsonb) from public, anon;
grant execute on function public.save_tour(jsonb), public.save_news(jsonb),
  public.save_info_page(jsonb) to authenticated;
