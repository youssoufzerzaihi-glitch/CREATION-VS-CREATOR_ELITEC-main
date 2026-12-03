-- =====================================================================
-- Multiple admins + admin delete
-- Run in Supabase SQL Editor. Safe to re-run. Requires schema + 002 + 003.
--
-- Admin codes:
--   existing: ELITEC2026YZ  (public.admin_settings.admin_password)
--   added:    ELITEC1212    (public.admin_passwords)
-- Both can LIST, EDIT, DELETE. Add more: insert into public.admin_passwords.
-- =====================================================================

create table if not exists public.admin_passwords (
  password text primary key
);

-- carry over the existing admin code + add the new one
insert into public.admin_passwords (password)
  select admin_password from public.admin_settings where id = 1
on conflict do nothing;

insert into public.admin_passwords (password)
values ('ELITEC1212')
on conflict do nothing;

alter table public.admin_passwords enable row level security;  -- no policies: unreadable with public key

-- single check used by all admin RPCs
create or replace function public.is_admin(p text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_settings s where s.id = 1 and s.admin_password = p)
      or exists (select 1 from public.admin_passwords a where a.password = p)
$$;

revoke all on function public.is_admin(text) from public;
grant execute on function public.is_admin(text) to anon, authenticated;

-- re-create LIST with is_admin
create or replace function public.admin_list_registrations(admin_password text)
returns setof public.registrations
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin(admin_password) then
    raise exception 'invalid admin password' using errcode = '42501';
  end if;
  return query select * from public.registrations order by created_at desc;
end;
$$;

revoke all on function public.admin_list_registrations(text) from public;
grant execute on function public.admin_list_registrations(text) to anon, authenticated;

-- re-create UPDATE (edit) with is_admin
create or replace function public.admin_update_registration(admin_password text, registration_id uuid, patch jsonb)
returns public.registrations
language plpgsql
security definer
set search_path = public
as $$
declare result public.registrations;
begin
  if not public.is_admin(admin_password) then
    raise exception 'invalid admin password' using errcode = '42501';
  end if;

  update public.registrations r set
    registration_type = coalesce(patch->>'registration_type', r.registration_type),
    category          = coalesce(patch->>'category', r.category),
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

-- DELETE a registration
create or replace function public.admin_delete_registration(admin_password text, registration_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare deleted_count int;
begin
  if not public.is_admin(admin_password) then
    raise exception 'invalid admin password' using errcode = '42501';
  end if;

  delete from public.registrations where id = admin_delete_registration.registration_id;
  get diagnostics deleted_count = row_count;
  return deleted_count > 0;
end;
$$;

revoke all on function public.admin_delete_registration(text, uuid) from public;
grant execute on function public.admin_delete_registration(text, uuid) to anon, authenticated;
