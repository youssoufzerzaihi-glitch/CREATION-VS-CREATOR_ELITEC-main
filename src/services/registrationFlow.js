const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePerson(prefix, person, errors, includeStudy = false) {
  if (person.fullName.trim().length < 2) errors[`${prefix}.fullName`] = 'validation.fullName';
  if (!emailPattern.test(person.email.trim())) errors[`${prefix}.email`] = 'validation.email';
  if (person.phone.trim().length < 6) errors[`${prefix}.phone`] = 'validation.phone';
  if (includeStudy) {
    if (person.fieldOfStudy.trim().length < 2) errors[`${prefix}.fieldOfStudy`] = 'validation.field';
    if (person.yearOfStudy.trim().length < 1) errors[`${prefix}.yearOfStudy`] = 'validation.year';
  }
}

export function validateIndividualRegistration(individual) {
  const errors = {};
  validatePerson('individual', individual, errors, true);
  if (individual.institution.trim().length < 2) errors['individual.institution'] = 'validation.institution';
  return errors;
}

export function validateTeamRegistration(teamName, teamLeader, institution, members) {
  const errors = {};
  if (teamName.trim().length < 2) errors.teamName = 'validation.teamName';
  validatePerson('leader', teamLeader, errors);
  if (institution.trim().length < 2) errors.teamInstitution = 'validation.institution';
  if (members.length < 3 || members.length > 4) errors.members = 'validation.teamSize';
  return errors;
}

export function buildRegistrationPayload(registrationType, individual, teamName, teamLeader, institution, members, category = '') {
  if (registrationType === 'individual') return { registrationType, ...individual, ...(category ? { category } : {}) };
  if (registrationType === 'team') {
    return {
      registrationType,
      ...(category ? { category } : {}),
      teamName: teamName.trim(),
      teamLeader: { ...teamLeader },
      institution: institution.trim(),
      members: members.map((member) => ({ ...member }))
    };
  }
  throw new TypeError('A valid registration type is required.');
}
