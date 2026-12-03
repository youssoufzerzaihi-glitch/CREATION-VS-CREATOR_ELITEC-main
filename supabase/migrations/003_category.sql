-- Add registration category (Improvement / Problem Solving / Well-being)
alter table public.registrations add column if not exists category text;

-- allow admin to update it too (re-create admin_update_registration)
create or replace function public.admin_update_registration(admin_password text, registration_id uuid, patch jsonb)
returns public.registrations
language plpgsql
security definer
set search_path = public
as $$
declare result public.registrations;
begin
  if not exists (
    select 1 from public.admin_settings s
    where s.id = 1 and s.admin_password = admin_update_registration.admin_password
  ) then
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
