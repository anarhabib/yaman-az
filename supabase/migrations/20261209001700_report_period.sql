-- The report of a partner for any period, from one day to another, both days
-- counted, in Baku time. It replaces the report of one month: a month is the
-- period from its first to its last day.
--
-- A period is at most 366 days, so one request cannot read the whole history.
-- Error code YM005: the period is wrong.

drop function public.partner_report(uuid, date);
drop function public.admin_partner_report(uuid, uuid, date);
drop function private.report_rows(uuid, date);

create function private.report_rows(owner uuid, from_day date, to_day date)
returns table (
  confirmed_at timestamptz, customer_name text, amount numeric,
  reimbursement_percent numeric, reimbursement numeric)
language plpgsql stable set search_path = '' as $$
begin
  if from_day is null or to_day is null or from_day > to_day
    or to_day - from_day > 365
  then
    raise exception 'the period is wrong' using errcode = 'YM005';
  end if;

  return query
  select r.confirmed_at, private.mask_name(c.full_name), r.amount,
    r.reimbursement_percent,
    round(r.amount * r.reimbursement_percent / 100, 2)
  from public.redemption_requests r
  join public.profiles c on c.id = r.customer_id
  where r.partner_id = owner and r.status = 'confirmed'
    and (r.confirmed_at at time zone 'Asia/Baku')::date
      between from_day and to_day
  order by r.confirmed_at, r.id;
end
$$;

create function public.partner_report(
  actor uuid, from_day date, to_day date)
returns table (
  confirmed_at timestamptz, customer_name text, amount numeric,
  reimbursement_percent numeric, reimbursement numeric)
language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
begin
  return query select * from private.report_rows(mine, from_day, to_day);
end
$$;

-- For the admin: any partner, also a deactivated one.
create function public.admin_partner_report(
  target uuid, actor uuid, from_day date, to_day date)
returns table (
  confirmed_at timestamptz, customer_name text, amount numeric,
  reimbursement_percent numeric, reimbursement numeric)
language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_admin(actor);

  return query select * from private.report_rows(target, from_day, to_day);
end
$$;

revoke execute on function private.report_rows(uuid, date, date),
  public.partner_report(uuid, date, date),
  public.admin_partner_report(uuid, uuid, date, date)
from public, anon, authenticated;
grant execute on function public.partner_report(uuid, date, date),
  public.admin_partner_report(uuid, uuid, date, date) to service_role;
