import { supabase } from './supabase.js';

/**
 * Persists a registration to Supabase (`public.registrations`).
 *
 * Individual payload:
 * { registrationType: 'individual', fullName, email, phone, institution, fieldOfStudy, yearOfStudy }
 *
 * Team payload:
 * { registrationType: 'team', teamName, teamLeader: { fullName, email, phone }, institution, members: [{ fullName, email, phone }] }
 * `members` contains the additional participants; the team leader is included separately.
 * Only the leader's details are required; other members are slots (team size 4-5 total) and may have empty fields.
 *
 * Resolves with { ok: true } only after the registration has been persisted.
 */
export async function submitRegistration(payload) {
  if (!payload || !['individual', 'team'].includes(payload.registrationType)) {
    throw new TypeError('A valid registration type is required.');
  }

  const row = payload.registrationType === 'individual'
    ? {
        registration_type: 'individual',
        category: payload.category ?? '',
        full_name: payload.fullName ?? '',
        email: payload.email ?? '',
        phone: payload.phone ?? '',
        institution: payload.institution ?? '',
        field_of_study: payload.fieldOfStudy ?? '',
        year_of_study: payload.yearOfStudy ?? '',
        payload
      }
    : {
        registration_type: 'team',
        category: payload.category ?? '',
        full_name: payload.teamLeader?.fullName ?? '',
        email: payload.teamLeader?.email ?? '',
        phone: payload.teamLeader?.phone ?? '',
        institution: payload.institution ?? '',
        team_name: payload.teamName ?? '',
        team_leader: payload.teamLeader ?? {},
        members: Array.isArray(payload.members) ? payload.members : [],
        payload
      };

  const { error } = await supabase.from('registrations').insert(row);
  if (error) {
    const failure = new Error(`Registration could not be saved: ${error.message}`);
    failure.code = 'REGISTRATION_SAVE_FAILED';
    failure.cause = error;
    throw failure;
  }

  return { ok: true };
}
