import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRegistrationPayload,
  validateIndividualRegistration,
  validateTeamRegistration
} from '../src/services/registrationFlow.js';

const participant = (fullName = 'Alex Example') => ({
  fullName,
  email: `${fullName.split(' ')[0].toLowerCase()}@example.com`,
  phone: '+213555123456'
});

const individual = {
  ...participant(),
  institution: 'University of Jijel',
  fieldOfStudy: 'Computer Science',
  yearOfStudy: '2nd year'
};

test('individual path accepts complete information and identifies its payload type', () => {
  assert.deepEqual(validateIndividualRegistration(individual), {});
  assert.deepEqual(buildRegistrationPayload('individual', individual, '', {}, '', []), {
    registrationType: 'individual',
    ...individual
  });
});

test('individual path validates all six requested fields', () => {
  const errors = validateIndividualRegistration({
    fullName: '', email: '', phone: '', institution: '', fieldOfStudy: '', yearOfStudy: ''
  });
  assert.deepEqual(Object.keys(errors).sort(), [
    'individual.email', 'individual.fieldOfStudy', 'individual.fullName',
    'individual.institution', 'individual.phone', 'individual.yearOfStudy'
  ]);
});

test('team path accepts four participants including the leader and keeps leader separate', () => {
  const leader = participant('Team Leader');
  const members = [participant('Member One'), participant('Member Two'), participant('Member Three')];
  assert.deepEqual(validateTeamRegistration('Team One', leader, 'University of Jijel', members), {});
  const payload = buildRegistrationPayload('team', {}, 'Team One', leader, 'University of Jijel', members);
  assert.equal(payload.registrationType, 'team');
  assert.equal(payload.teamLeader.fullName, 'Team Leader');
  assert.equal(payload.members.length + 1, 4);
});

test('team path accepts five participants including the leader', () => {
  const members = [participant('Member One'), participant('Member Two'), participant('Member Three'), participant('Member Four')];
  assert.deepEqual(validateTeamRegistration('Team One', participant('Team Leader'), 'University of Jijel', members), {});
});

test('team path rejects rosters below four or above five participants total', () => {
  const leader = participant('Team Leader');
  const minimumFailure = validateTeamRegistration('Team One', leader, 'University of Jijel', [participant('Member One'), participant('Member Two')]);
  const maximumFailure = validateTeamRegistration('Team One', leader, 'University of Jijel', [participant('Member One'), participant('Member Two'), participant('Member Three'), participant('Member Four'), participant('Member Five')]);
  assert.ok(minimumFailure.members);
  assert.ok(maximumFailure.members);
});
