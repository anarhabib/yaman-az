-- new → confirmed → completed. A cancelled order stays cancelled; a completed
-- one may still be cancelled (docs/PLAN.md, 9.4). The check is a trigger, so
-- that no writer can skip it. Setting the same status again is rejected too:
-- a second confirmation must not replace the rate.
create function private.check_order_transition() returns trigger
language plpgsql set search_path = '' as $$
begin
  if (old.status, new.status) not in (
    ('new', 'confirmed'), ('confirmed', 'completed'), ('new', 'cancelled'),
    ('confirmed', 'cancelled'), ('completed', 'cancelled'))
  then
    raise exception 'order cannot move from % to %', old.status, new.status
      using errcode = 'YM003';
  end if;
  return new;
end
$$;

create trigger check_transition before update of status on public.orders
for each row execute function private.check_order_transition();

alter table public.orders
  add constraint orders_confirmed_in_azn check (
    status not in ('confirmed', 'completed') or subtotal_azn is not null);

-- Orders change only through the functions below.
revoke update on public.orders from service_role;

-- Only the site's server calls the functions below. It names the signed-in
-- staff member, whose role is checked again here. auth.uid() then records
-- that person in the status history and the audit log.
create function private.act_as_staff(actor uuid) returns void
language plpgsql set search_path = '' as $$
begin
  perform set_config(
    'request.jwt.claim.sub', coalesce(actor::text, ''), true);
  perform private.require_staff();
end
$$;

create function private.set_order_status(target uuid, next_status text)
returns void language plpgsql set search_path = '' as $$
begin
  update public.orders set status = next_status where id = target;
  if not found then
    raise exception 'order not found' using errcode = 'YM003';
  end if;
end
$$;

-- "rate" is the price of one unit in AZN. It is ignored for AZN orders.
create function public.confirm_order(
  target uuid, actor uuid, rate numeric default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  applied numeric(10, 4);
begin
  perform private.act_as_staff(actor);

  select case when o.currency = 'AZN' then 1 else rate end into applied
  from public.orders o where o.id = target;
  if found and (applied is null or applied <= 0) then
    raise exception 'exchange rate is required' using errcode = 'YM004';
  end if;

  -- One statement, so the audit log gets one row for the confirmation.
  update public.orders set status = 'confirmed', exchange_rate = applied,
    subtotal_azn = round(subtotal * applied, 2),
    amount_due = round(subtotal * applied, 2) - bonus_applied
  where id = target;
  if not found then
    raise exception 'order not found' using errcode = 'YM003';
  end if;
end
$$;

create function public.complete_order(target uuid, actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_staff(actor);
  perform private.set_order_status(target, 'completed');
end
$$;

create function public.cancel_order(target uuid, actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_staff(actor);
  perform private.set_order_status(target, 'cancelled');
end
$$;

revoke execute on function public.confirm_order(uuid, uuid, numeric),
  public.complete_order(uuid, uuid), public.cancel_order(uuid, uuid)
from public, anon, authenticated;
grant execute on function public.confirm_order(uuid, uuid, numeric),
  public.complete_order(uuid, uuid), public.cancel_order(uuid, uuid)
to service_role;

-- Email lives in auth.users and managers may not read roles, so the customer
-- list is a function. Only an admin gets the role column filled.
create function public.list_customers(search text default '')
returns table (
  id uuid, full_name text, phone text, email text, role public.app_role,
  order_count bigint, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.require_staff();

  return query
  select p.id, p.full_name, p.phone, u.email::text,
    case when private.is_admin() then r.role end,
    (select count(*) from public.orders o where o.customer_id = p.id),
    p.created_at
  from public.profiles p
  join auth.users u on u.id = p.id
  join public.user_roles r on r.user_id = p.id
  where strpos(
    lower(concat_ws(' ', p.full_name, u.email, p.phone)), lower(search)) > 0
    or search = ''
  order by p.created_at desc, p.id;
end
$$;

revoke execute on function public.list_customers(text) from public, anon;
grant execute on function public.list_customers(text) to authenticated;

-- Nobody changes their own role, so an admin cannot lock the panel by mistake.
drop policy roles_admin_write on public.user_roles;
create policy roles_admin_write on public.user_roles for all to authenticated
using (private.is_admin() and user_id <> auth.uid())
with check (private.is_admin() and user_id <> auth.uid());
