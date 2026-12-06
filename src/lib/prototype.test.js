import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateLogin, targetValue, registrationWindow, attendancePresentation, resolveDraft, matchCatalog, remainingLoginAttempts } from './prototype.js';

test('roll numbers and passwords accept only the documented format and boundary', () => {
  assert.deepEqual(validateLogin('00F-0001', 'password'), { roll: true, password: true });
  assert.deepEqual(validateLogin('00f-0001', 'short'), { roll: false, password: false });
  assert.equal(remainingLoginAttempts(1), 2);
  assert.equal(remainingLoginAttempts(4), 0);
});

test('targets preserve both numeric boundaries and reject blanks, infinity and overflow', () => {
  for (const value of [0, 70, 100]) assert.equal(targetValue(String(value)), value);
  for (const value of ['', 'Infinity', '-1', '101', 'everything']) assert.equal(targetValue(value), null);
});

test('registration takes the next announced window over a closed semester', () => {
  const semesters = [
    { isCurrent: true, registrationWindow: { opens: '2026-08-01', closes: '2026-08-05' } },
    { label: 'Spring 2027', registrationWindow: { opens: '2026-11-01', closes: '2026-11-08' } },
  ];
  assert.equal(registrationWindow(semesters, '2026-10-26').opensIn, 6);
  assert.equal(registrationWindow(semesters, '2026-11-01').opensIn, 0);
  assert.equal(registrationWindow([], '2026-10-26'), undefined);
});

test('attendance keeps the shortfall separate from absences allowed', () => {
  assert.equal(attendancePresentation(null), null);
  const result = attendancePresentation({ totalScheduled: 2, held: 1, headroom: -1,
    lectures: [{ date: '2026-10-01', present: 'A' }] });
  assert.equal(result.shortfall, 1);
  assert.equal(result.misses, 0);
  assert.deepEqual(result.fullTerm.map((row) => row.status), ['absent', 'upcoming']);
});

test('registration validates credit locks, overlaps and alternatives after edits', () => {
  const slot = { day: 'Mon', start: '08:30', end: '10:00' };
  const catalog = [
    { code: 'A', title: 'Alpha', creditHours: 3, sections: [{ id: '1', slots: [slot] }] },
    { code: 'B', title: 'Beta', type: 'elective', creditHours: 3, sections: [
      { id: '1', slots: [slot] }, { id: '2', slots: [{ ...slot, day: 'Tue' }] },
    ] },
    { code: 'C', title: 'Capstone', minimumCredits: 90, sections: [{ id: '1', slots: [] }] },
  ];
  const student = { creditsRequired: 130 };
  const first = { code: 'A', section: '1' };
  const clash = resolveDraft(catalog, [first, { code: 'B', section: '1' }], [], student, []);
  assert.equal(clash.canSave, false);
  assert.equal(clash.rows[1].alternatives[0].id, '2');
  assert.equal(clash.options[2].creditLock, true);
  const clear = resolveDraft(catalog, [first, { code: 'B', section: '2' }], [], student, []);
  assert.equal(clear.canSave, true);
  assert.equal(clear.credits, 6);
  assert.equal(matchCatalog(clear.options, 'BETA', { elective: true, fits: true })[0].code, 'B');
  assert.equal(resolveDraft(catalog, [], [], student, []).canSave, false);
  assert.equal(resolveDraft(catalog, [first], [], student, [{ registrationHold: true, status: 'unpaid' }]).feeHold, true);
});
