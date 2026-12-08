create table public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  image_path text,
  published_at date not null default private.baku_today(),
  status text not null default 'draft' check (status in ('draft', 'published'))
);

create table public.news_translations (
  news_id uuid not null references public.news (id) on delete cascade,
  locale text not null check (locale in ('az', 'ru', 'en')),
  title text not null check (title <> ''),
  body text not null default '',
  primary key (news_id, locale)
);

create table public.info_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  sort_order smallint not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published'))
);

create table public.info_page_translations (
  page_id uuid not null references public.info_pages (id) on delete cascade,
  locale text not null check (locale in ('az', 'ru', 'en')),
  title text not null check (title <> ''),
  body text not null default '',
  primary key (page_id, locale)
);

create table public.exchange_rates (
  currency text primary key check (currency in ('USD', 'EUR')),
  rate_to_azn numeric(10, 4) not null check (rate_to_azn > 0),
  updated_at timestamptz not null default now()
);

insert into public.exchange_rates (currency, rate_to_azn)
values ('USD', 1.7), ('EUR', 1.95);

alter table public.news enable row level security;
alter table public.news_translations enable row level security;
alter table public.info_pages enable row level security;
alter table public.info_page_translations enable row level security;
alter table public.exchange_rates enable row level security;

create policy news_read on public.news for select using (
  (status = 'published' and published_at <= private.baku_today())
  or private.is_staff()
);
-- The subquery is itself filtered by the parent table's policy.
create policy news_text_read on public.news_translations for select
using (exists (select 1 from public.news n where n.id = news_id));
create policy info_read on public.info_pages for select
using (status = 'published' or private.is_staff());
create policy info_text_read on public.info_page_translations for select
using (exists (select 1 from public.info_pages p where p.id = page_id));
create policy rates_read on public.exchange_rates for select using (true);

do $$
declare
  name text;
begin
  foreach name in array array[
    'news', 'news_translations', 'info_pages', 'info_page_translations',
    'exchange_rates'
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
