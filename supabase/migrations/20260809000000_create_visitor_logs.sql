create extension if not exists pgcrypto;

create table if not exists public.visitor_logs (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null,
  ip_address inet,
  country text,
  region text,
  city text,
  pathname text not null,
  referrer text,
  user_agent text,
  visited_at timestamptz not null default now()
);

create index if not exists visitor_logs_visited_at_idx on public.visitor_logs (visited_at desc);
create index if not exists visitor_logs_visitor_id_idx on public.visitor_logs (visitor_id);
create index if not exists visitor_logs_pathname_idx on public.visitor_logs (pathname);

alter table public.visitor_logs enable row level security;
alter table public.visitor_logs force row level security;

drop policy if exists visitor_logs_deny_anon_select on public.visitor_logs;
drop policy if exists visitor_logs_deny_authenticated_select on public.visitor_logs;

create policy visitor_logs_deny_anon_select
on public.visitor_logs
for select
to anon
using (false);

create policy visitor_logs_deny_authenticated_select
on public.visitor_logs
for select
to authenticated
using (false);

revoke all on table public.visitor_logs from anon, authenticated, public;
grant insert on table public.visitor_logs to service_role;