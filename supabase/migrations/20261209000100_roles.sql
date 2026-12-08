-- Helpers live in a schema that the Data API does not expose.
create schema if not exists private;
grant usage on schema private to anon, authenticated;

create type public.app_role as enum ('customer', 'partner', 'manager', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text,
  locale text not null default 'az' check (locale in ('az', 'ru', 'en')),
  created_at timestamptz not null default now()
);

-- Kept apart from profiles so that nobody can edit their own role.
create table public.user_roles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now()
);

create function private.current_app_role() returns public.app_role
language sql stable security definer set search_path = '' as $$
  select role from public.user_roles where user_id = auth.uid()
$$;

create function private.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(private.current_app_role() in ('manager', 'admin'), false)
$$;

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(private.current_app_role() = 'admin', false)
$$;

create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- The role is never taken from sign-up data, which the visitor controls.
  insert into public.profiles (id) values (new.id);
  insert into public.user_roles (user_id) values (new.id);
  return new;
end
$$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function private.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;

revoke all on public.profiles, public.user_roles from anon, authenticated;
grant select on public.profiles, public.user_roles to authenticated;
grant update (full_name, phone, locale) on public.profiles to authenticated;
grant insert, update, delete on public.user_roles to authenticated;
grant all on public.profiles, public.user_roles to service_role;

create policy profiles_read on public.profiles for select to authenticated
using (id = auth.uid() or private.is_staff());

create policy profiles_update_own on public.profiles for update to authenticated
using (id = auth.uid()) with check (id = auth.uid());

create policy roles_read on public.user_roles for select to authenticated
using (user_id = auth.uid() or private.is_admin());

create policy roles_admin_write on public.user_roles for all to authenticated
using (private.is_admin()) with check (private.is_admin());
