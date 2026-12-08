create table public.countries (
  code text primary key check (code ~ '^[A-Z]{2}$'),
  region text not null check (region in ('azerbaijan', 'turkey', 'world'))
);

insert into public.countries (code, region) values
  ('AZ', 'azerbaijan'), ('TR', 'turkey'), ('AE', 'world'), ('IT', 'world'),
  ('GE', 'world'), ('FR', 'world'), ('ES', 'world'), ('DE', 'world'),
  ('GB', 'world'), ('CH', 'world'), ('CZ', 'world'), ('SK', 'world'),
  ('GR', 'world'), ('EG', 'world'), ('MV', 'world'), ('TH', 'world'),
  ('ID', 'world'), ('SA', 'world'), ('ME', 'world'), ('RS', 'world');

create table public.tours (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  country_code text not null references public.countries (code),
  hotel_name text not null,
  hotel_stars smallint not null check (hotel_stars between 1 and 5),
  status text not null default 'draft' check (status in ('draft', 'published')),
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.tour_translations (
  tour_id uuid not null references public.tours (id) on delete cascade,
  locale text not null check (locale in ('az', 'ru', 'en')),
  title text not null check (title <> ''),
  summary text not null default '',
  included text[] not null default '{}',
  excluded text[] not null default '{}',
  primary key (tour_id, locale)
);

create table public.tour_departures (
  id uuid primary key default gen_random_uuid(),
  tour_id uuid not null references public.tours (id) on delete cascade,
  start_date date not null,
  end_date date not null,
  price numeric(12, 2) not null check (price > 0),
  currency text not null check (currency in ('AZN', 'USD', 'EUR')),
  check (end_date >= start_date)
);

create table public.tour_images (
  id uuid primary key default gen_random_uuid(),
  tour_id uuid not null references public.tours (id) on delete cascade,
  path text not null,
  sort_order smallint not null default 0
);

create index on public.tour_departures (tour_id, start_date);
create index on public.tour_images (tour_id, sort_order);

-- The database runs in UTC, so "today" must be asked for in Baku time.
create function private.baku_today() returns date
language sql stable set search_path = '' as $$
  select (now() at time zone 'Asia/Baku')::date
$$;

create function private.tour_is_public(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.tours t
    join public.tour_departures d on d.tour_id = t.id
    where t.id = target and t.status = 'published'
      and d.start_date >= private.baku_today()
  )
$$;

alter table public.countries enable row level security;
alter table public.tours enable row level security;
alter table public.tour_translations enable row level security;
alter table public.tour_departures enable row level security;
alter table public.tour_images enable row level security;

create policy countries_read on public.countries for select using (true);
create policy tours_read on public.tours for select
using (private.tour_is_public(id) or private.is_staff());
create policy translations_read on public.tour_translations for select
using (private.tour_is_public(tour_id) or private.is_staff());
create policy images_read on public.tour_images for select
using (private.tour_is_public(tour_id) or private.is_staff());
create policy departures_read on public.tour_departures for select
using (
  (private.tour_is_public(tour_id) and start_date >= private.baku_today())
  or private.is_staff()
);

do $$
declare
  name text;
begin
  foreach name in array array[
    'tours', 'tour_translations', 'tour_departures', 'tour_images'
  ] loop
    execute format('revoke all on public.%I from anon, authenticated', name);
    execute format('grant select on public.%I to anon', name);
    execute format(
      'grant select, insert, update, delete on public.%I to authenticated', name);
    execute format('grant all on public.%I to service_role', name);
    execute format(
      'create policy staff_write on public.%I for all to authenticated
       using (private.is_staff()) with check (private.is_staff())', name);
  end loop;
end
$$;

revoke all on public.countries from anon, authenticated;
grant select on public.countries to anon, authenticated;
grant all on public.countries to service_role;
