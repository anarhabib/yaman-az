-- A customer with orders or bonus history cannot be deleted, so an admin
-- deactivates the account instead. It cannot sign in until it is activated
-- again, and its history stays.
alter table public.profiles add column is_active boolean not null default true;

-- Customers update only full_name, phone and locale (see the roles migration),
-- so nobody can activate their own account.
create trigger audit after update of is_active on public.profiles
for each row execute function private.audit_row();

create function public.set_customer_active(
  target uuid, actor uuid, active boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_admin(actor);
  if target = actor then
    raise exception 'nobody deactivates their own account'
      using errcode = 'YM005';
  end if;

  update public.profiles set is_active = active where id = target;
  if not found then
    raise exception 'customer not found' using errcode = 'YM007';
  end if;

  -- Auth refuses a banned user at sign-in and when a session is refreshed.
  update auth.users
  set banned_until = case when active then null
    else now() + interval '100 years' end
  where id = target;
  if not active then
    delete from auth.sessions where user_id = target;
  end if;
end
$$;

revoke execute on function public.set_customer_active(uuid, uuid, boolean)
from public, anon, authenticated;
grant execute on function public.set_customer_active(uuid, uuid, boolean)
to service_role;

-- "only_active" hides deactivated accounts.
drop function public.list_customers(text);
create function public.list_customers(
  search text default '', only_active boolean default false)
returns table (
  id uuid, full_name text, phone text, email text, role public.app_role,
  order_count bigint, created_at timestamptz, is_active boolean)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.require_staff();

  return query
  select p.id, p.full_name, p.phone, u.email::text,
    case when private.is_admin() then r.role end,
    (select count(*) from public.orders o where o.customer_id = p.id),
    p.created_at, p.is_active
  from public.profiles p
  join auth.users u on u.id = p.id
  join public.user_roles r on r.user_id = p.id
  where (strpos(
    lower(concat_ws(' ', p.full_name, u.email, p.phone)), lower(search)) > 0
    or search = '')
    and (p.is_active or not only_active)
  order by p.created_at desc, p.id;
end
$$;

revoke execute on function public.list_customers(text, boolean)
from public, anon;
grant execute on function public.list_customers(text, boolean)
to authenticated;
