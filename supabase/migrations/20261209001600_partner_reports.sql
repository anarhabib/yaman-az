-- The monthly report of a partner: the confirmed redemptions of one month,
-- counted in Baku time, with the amount Yaman pays back for each. It is a
-- function and not a view, so that a partner sees only its own rows whatever
-- the caller asks for.

create function private.report_rows(owner uuid, month_start date)
returns table (
  confirmed_at timestamptz, customer_name text, amount numeric,
  reimbursement_percent numeric, reimbursement numeric)
language sql stable set search_path = '' as $$
  select r.confirmed_at, private.mask_name(c.full_name), r.amount,
    r.reimbursement_percent,
    round(r.amount * r.reimbursement_percent / 100, 2)
  from public.redemption_requests r
  join public.profiles c on c.id = r.customer_id
  where r.partner_id = owner and r.status = 'confirmed'
    and (r.confirmed_at at time zone 'Asia/Baku')::date
      >= date_trunc('month', month_start)::date
    and (r.confirmed_at at time zone 'Asia/Baku')::date
      < (date_trunc('month', month_start) + interval '1 month')::date
  order by r.confirmed_at, r.id
$$;

create function public.partner_report(actor uuid, month_start date)
returns table (
  confirmed_at timestamptz, customer_name text, amount numeric,
  reimbursement_percent numeric, reimbursement numeric)
language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
begin
  return query select * from private.report_rows(mine, month_start);
end
$$;

-- For the admin: any partner, also a deactivated one.
create function public.admin_partner_report(
  target uuid, actor uuid, month_start date)
returns table (
  confirmed_at timestamptz, customer_name text, amount numeric,
  reimbursement_percent numeric, reimbursement numeric)
language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_admin(actor);

  return query select * from private.report_rows(target, month_start);
end
$$;

revoke execute on function private.report_rows(uuid, date),
  public.partner_report(uuid, date),
  public.admin_partner_report(uuid, uuid, date)
from public, anon, authenticated;
grant execute on function public.partner_report(uuid, date),
  public.admin_partner_report(uuid, uuid, date) to service_role;
