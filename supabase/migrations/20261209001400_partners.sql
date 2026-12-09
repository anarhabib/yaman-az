-- Partners (docs/PLAN.md, 5): the hotels, restaurants and shops that accept
-- bonus. An admin keeps the list and says who works for each partner.
--
-- A worker belongs to one partner only. The panel opens for a user who has
-- the role "partner" and a membership in an active partner: the role alone
-- (an admin may change it on the customers page) and the membership alone
-- are not enough.

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  type text not null check (type in ('hotel', 'restaurant', 'shop')),
  -- The share of the spent bonus that Yaman pays back. Each redemption keeps
  -- the value of its own moment.
  reimbursement_percent numeric(5, 2) not null default 100
    check (reimbursement_percent between 0 and 100),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.partner_members (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  -- A partner with workers cannot be deleted: deactivate it instead.
  partner_id uuid not null references public.partners (id) on delete restrict,
  created_at timestamptz not null default now()
);

create index on public.partner_members (partner_id);

create trigger audit after insert or update or delete on public.partners
for each row execute function private.audit_row();
create trigger audit after insert or update or delete on public.partner_members
for each row execute function private.audit_row();

alter table public.partners enable row level security;
alter table public.partner_members enable row level security;

revoke all on public.partners, public.partner_members
from anon, authenticated, service_role;
grant select, insert, update, delete on public.partners to authenticated;
grant select on public.partner_members to authenticated;
-- The server key is used by the tests; members change only through the
-- functions below.
grant all on public.partners to service_role;
grant select on public.partner_members to service_role;

create policy partners_admin on public.partners for all to authenticated
using (private.is_admin()) with check (private.is_admin());

create policy partner_members_admin_read on public.partner_members
for select to authenticated using (private.is_admin());

-- Who may work for a partner: an existing, active customer account. Staff
-- keep their role, so a manager is never turned into a partner.
create function public.add_partner_member(
  target_partner uuid, member_email text, actor uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  member uuid;
  member_role public.app_role;
begin
  perform private.act_as_admin(actor);
  perform 1 from public.partners p where p.id = target_partner;
  if not found then
    raise exception 'partner not found' using errcode = 'YM003';
  end if;

  select u.id into member from auth.users u
  join public.profiles p on p.id = u.id
  where lower(u.email) = lower(btrim(coalesce(member_email, '')))
    and p.is_active;
  if member is null then
    raise exception 'account not found' using errcode = 'YM007';
  end if;

  select r.role into member_role from public.user_roles r
  where r.user_id = member for update;
  if member_role in ('manager', 'admin')
    or exists (select 1 from public.partner_members m where m.user_id = member)
  then
    raise exception 'this account cannot become a partner worker'
      using errcode = 'YM005';
  end if;

  insert into public.partner_members (user_id, partner_id)
  values (member, target_partner);
  update public.user_roles set role = 'partner' where user_id = member;

  return member;
end
$$;

-- The worker goes back to being a customer.
create function public.remove_partner_member(target_user uuid, actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_admin(actor);
  delete from public.partner_members where user_id = target_user;
  if not found then
    raise exception 'worker not found' using errcode = 'YM007';
  end if;

  update public.user_roles set role = 'customer'
  where user_id = target_user and role = 'partner';
end
$$;

create function public.list_partner_members(target uuid)
returns table (
  user_id uuid, full_name text, email text, phone text, added_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;

  return query
  select m.user_id, p.full_name, u.email::text, p.phone, m.created_at
  from public.partner_members m
  join public.profiles p on p.id = m.user_id
  join auth.users u on u.id = m.user_id
  where m.partner_id = target
  order by m.created_at, m.user_id;
end
$$;

-- The partner of a signed-in worker, or an error. Every partner function
-- starts here, so that the panel and the database agree on who may act.
create function private.require_partner(actor uuid) returns uuid
language plpgsql set search_path = '' as $$
declare
  found_partner uuid;
begin
  perform private.set_actor(actor);

  select m.partner_id into found_partner
  from public.partner_members m
  join public.partners p on p.id = m.partner_id
  join public.user_roles r on r.user_id = m.user_id
  where m.user_id = actor and p.is_active and r.role = 'partner';
  if found_partner is null then
    raise exception 'partner workers only' using errcode = '42501';
  end if;

  return found_partner;
end
$$;

-- The partner sees "Anar H.", never the whole name.
create function private.mask_name(full_name text) returns text
language plpgsql immutable set search_path = '' as $$
declare
  parts text[] := regexp_split_to_array(btrim(coalesce(full_name, '')), '\s+');
begin
  return case
    when parts[1] = '' then ''
    when array_length(parts, 1) = 1 then parts[1]
    else parts[1] || ' ' || left(parts[2], 1) || '.'
  end;
end
$$;

create function public.partner_context(actor uuid)
returns table (partner_id uuid, name text, type text)
language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
begin
  return query
  select p.id, p.name, p.type from public.partners p where p.id = mine;
end
$$;

revoke execute on function private.require_partner(uuid),
  private.mask_name(text) from public, anon, authenticated;
revoke execute on function public.add_partner_member(uuid, text, uuid),
  public.remove_partner_member(uuid, uuid), public.list_partner_members(uuid),
  public.partner_context(uuid) from public, anon, authenticated;
grant execute on function public.add_partner_member(uuid, text, uuid),
  public.remove_partner_member(uuid, uuid), public.partner_context(uuid)
to service_role;
grant execute on function public.list_partner_members(uuid) to authenticated;
