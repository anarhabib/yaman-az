-- Customers can edit their profile through the Data API, so the limits live here.
alter table public.profiles
  add constraint profiles_full_name_length check (char_length(full_name) <= 80),
  add constraint profiles_phone_format check (phone ~ '^\+?[0-9 ()-]{7,20}$');

create or replace function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  details jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  -- Sign-up data is controlled by the visitor: bad values are dropped,
  -- and the role is never read from it.
  insert into public.profiles (id, full_name, phone, locale)
  values (
    new.id,
    left(trim(coalesce(details ->> 'full_name', '')), 80),
    case when details ->> 'phone' ~ '^\+?[0-9 ()-]{7,20}$'
      then details ->> 'phone' end,
    case when details ->> 'locale' in ('az', 'ru', 'en')
      then details ->> 'locale' else 'az' end
  );
  insert into public.user_roles (user_id) values (new.id);
  return new;
end
$$;
