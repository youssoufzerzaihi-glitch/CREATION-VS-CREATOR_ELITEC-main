-- =====================================================================
-- ELITEC registration schema for Supabase (Postgres)
-- Run in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- Safe to re-run.
--
-- Admin access = single password gate (default 'ELITEC2026YZ') via a
-- security-definer RPC. No Supabase Auth account is needed.
-- =====================================================================

-- ---------- registrations table ----------
create table if not exists public.registrations (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  registration_type text not null check (registration_type in ('individual', 'team')),

  -- person columns (individual => registrant; team => team leader)
  full_name         text,
  email             text,
  phone             text,
  institution       text,
  field_of_study    text,
  year_of_study     text,

  -- team columns
  team_name         text,
  team_leader       jsonb,                                   -- { fullName, email, phone }
  members           jsonb not null default '[]'::jsonb,      -- other participants; fields may be empty

  -- raw payload exactly as submitted by the app
  payload           jsonb not null default '{}'::jsonb
);

create index if not exists registrations_created_at_idx on public.registrations (created_at desc);
create index if not exists registrations_type_idx on public.registrations (registration_type);

alter table public.registrations enable row level security;

-- anyone (anonymous visitors) can SUBMIT a registration; nobody can read via the public key
drop policy if exists "public can insert registrations" on public.registrations;
create policy "public can insert registrations"
  on public.registrations
  for insert
  to anon, authenticated
  with check (true);

-- remove the old Supabase-Auth admin policies if they exist
drop policy if exists "admins can read registrations" on public.registrations;
drop policy if exists "admins can delete registrations" on public.registrations;

grant usage on schema public to anon, authenticated;
grant insert on public.registrations to anon, authenticated;

-- ---------- admin password gate ----------
-- admin_settings has RLS enabled and NO policies: unreadable/unwritable with the public key.
create table if not exists public.admin_settings (
  id             integer primary key default 1 check (id = 1),
  admin_password text not null
);

insert into public.admin_settings (id, admin_password)
values (1, 'ELITEC2026YZ')
on conflict (id) do update set admin_password = excluded.admin_password;

alter table public.admin_settings enable row level security;

-- Change the password anytime with:
--   update public.admin_settings set admin_password = 'NEW-PASSWORD' where id = 1;

-- Returns registrations ONLY when admin_password matches; otherwise raises.
-- security definer => runs as table owner, bypassing RLS, but only after the check.
create or replace function public.admin_list_registrations(admin_password text)
returns setof public.registrations
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (
    select 1 from public.admin_settings s
    where s.id = 1 and s.admin_password = admin_list_registrations.admin_password
  ) then
    raise exception 'invalid admin password' using errcode = '42501';
  end if;

  return query
    select * from public.registrations
    order by created_at desc;
end;
$$;

revoke all on function public.admin_list_registrations(text) from public;
grant execute on function public.admin_list_registrations(text) to anon, authenticated;

-- =====================================================================
-- Admin edit support (append-only registrations + password-gated update)
-- Run in Supabase Dashboard -> SQL Editor. Safe to re-run.
-- Requires 001 schema (registrations + admin_settings) already applied.
-- =====================================================================

-- Admin editing goes through this security-definer RPC (password checked);
-- the table itself stays read-only for the public key (no UPDATE policy).
create or replace function public.admin_update_registration(admin_password text, registration_id uuid, patch jsonb)
returns public.registrations
language plpgsql
security definer
set search_path = public
as $$
declare
  result public.registrations;
begin
  if not exists (
    select 1 from public.admin_settings s
    where s.id = 1 and s.admin_password = admin_update_registration.admin_password
  ) then
    raise exception 'invalid admin password' using errcode = '42501';
  end if;

  update public.registrations r set
    registration_type = coalesce(patch->>'registration_type', r.registration_type),
    full_name         = coalesce(patch->>'full_name', r.full_name),
    email             = coalesce(patch->>'email', r.email),
    phone             = coalesce(patch->>'phone', r.phone),
    institution       = coalesce(patch->>'institution', r.institution),
    field_of_study    = coalesce(patch->>'field_of_study', r.field_of_study),
    year_of_study     = coalesce(patch->>'year_of_study', r.year_of_study),
    team_name         = coalesce(patch->>'team_name', r.team_name),
    team_leader       = coalesce(patch->'team_leader', r.team_leader),
    members           = coalesce(patch->'members', r.members),
    payload           = coalesce(patch->'payload', r.payload)
  where r.id = admin_update_registration.registration_id
  returning r.* into result;

  return result;
end;
$$;

revoke all on function public.admin_update_registration(text, uuid, jsonb) from public;
grant execute on function public.admin_update_registration(text, uuid, jsonb) to anon, authenticated;

-- =====================================================================
-- AFTER running this SQL:
--   1. Open the admin panel at  <your-site>/#admin
--   2. Log in with password:    ELITEC2026YZ
--   3. Submit a test registration on the site first (or insert a row)
--      to see data appear.
-- =====================================================================
