-- The customer's personal QR code (docs/PLAN.md, 5). The code carries only a
-- random token: no name, no address, no account id. A partner reads it to
-- find the customer, and the customer can replace it at any time.
--
-- Nobody but the server reads or writes this table. A customer gets the token
-- from get_customer_qr, a partner panel will look it up with the server key.
create table public.customer_qr (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id)
    on delete cascade,
  token text not null unique,
  created_at timestamptz not null default now(),
  renewed_at timestamptz not null default now()
);

alter table public.customer_qr enable row level security;

revoke all on public.customer_qr from anon, authenticated, service_role;
grant select on public.customer_qr to service_role;

-- 192 random bits, so a token cannot be guessed and says nothing about its
-- owner.
create function private.new_qr_token() returns text
language sql set search_path = '' as $$
  select encode(extensions.gen_random_bytes(24), 'hex')
$$;

-- Returns the token of "actor", and makes one at the first call. Two calls at
-- once end with the same token, because the user can have only one row.
create function public.get_customer_qr(actor uuid) returns text
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.customer_qr (user_id, token)
  values (actor, private.new_qr_token())
  on conflict (user_id) do nothing;

  return (select q.token from public.customer_qr q where q.user_id = actor);
end
$$;

-- The old code stops working at once.
create function public.renew_customer_qr(actor uuid) returns text
language sql security definer set search_path = '' as $$
  insert into public.customer_qr (user_id, token)
  values (actor, private.new_qr_token())
  on conflict (user_id) do update
  set token = excluded.token, renewed_at = now()
  returning token
$$;

revoke execute on function private.new_qr_token()
from public, anon, authenticated;
revoke execute on function public.get_customer_qr(uuid),
  public.renew_customer_qr(uuid) from public, anon, authenticated;
grant execute on function public.get_customer_qr(uuid),
  public.renew_customer_qr(uuid) to service_role;
