create table public.admin_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid,
  action text not null,
  entity text not null,
  entity_id text,
  before jsonb,
  after jsonb,
  created_at timestamptz not null default now()
);

create function private.audit_row() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  old_row jsonb := case when tg_op <> 'INSERT' then to_jsonb(old) end;
  new_row jsonb := case when tg_op <> 'DELETE' then to_jsonb(new) end;
  keys jsonb := coalesce(new_row, old_row);
begin
  if old_row is distinct from new_row then
    insert into public.admin_audit_log
      (actor_id, action, entity, entity_id, before, after)
    values (
      auth.uid(), tg_op, tg_table_name,
      coalesce(keys ->> 'id', keys ->> 'tour_id', keys ->> 'news_id',
        keys ->> 'page_id', keys ->> 'user_id', keys ->> 'currency'),
      old_row, new_row
    );
  end if;
  return null;
end
$$;

do $$
declare
  name text;
begin
  foreach name in array array[
    'user_roles', 'tours', 'tour_translations', 'tour_departures',
    'tour_images', 'news', 'news_translations', 'info_pages',
    'info_page_translations', 'exchange_rates'
  ] loop
    execute format(
      'create trigger audit after insert or update or delete on public.%I
       for each row execute function private.audit_row()', name);
  end loop;
end
$$;

create function private.reject_change() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception '% is append-only', tg_table_name;
end
$$;

create trigger audit_log_immutable
before update or delete on public.admin_audit_log
for each row execute function private.reject_change();

create trigger audit_log_no_truncate
before truncate on public.admin_audit_log
for each statement execute function private.reject_change();

alter table public.admin_audit_log enable row level security;
revoke all on public.admin_audit_log from anon, authenticated, service_role;
grant select on public.admin_audit_log to authenticated, service_role;

create policy audit_admin_read on public.admin_audit_log for select
to authenticated using (private.is_admin());
