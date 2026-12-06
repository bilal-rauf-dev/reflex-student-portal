import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alertDestination, buildAcademicRecords, findMatches, mergeRequests, testAttachment, updateRequest } from './account.js';

test('academic groups follow actual semester dates and report a signed change', () => {
  const records = [{ semesterId: '2026F', creditHours: 3, grade: 'A' }, { semesterId: '2026S', creditHours: 3, grade: 'B' }];
  const semesters = [{ id: '2026F', startDate: '2026-08-17' }, { id: '2026S', startDate: '2026-01-05' }];
  const result = buildAcademicRecords(records, semesters, [], 130);
  assert.deepEqual(result.summaries.map(({ id }) => id), ['2026S', '2026F']);
  assert.equal(result.summaries.at(-1).delta, '+0.50');
  assert.equal(result.cgpa, '3.50');
  assert.equal(buildAcademicRecords([], [], [], 130).cgpa, undefined);
});

test('attachments accept each allowed format at the size limit and reject bad types or sizes', () => {
  for (const type of ['application/pdf', 'image/jpeg', 'image/png']) {
    assert.equal(testAttachment({ type, size: 2097152 }), null);
  }
  assert.equal(testAttachment({ type: '', name: 'photo.JPG', size: 1 }), null);
  assert.equal(testAttachment({ type: 'text/plain', size: 1 }).key, 'requests.fileType');
  assert.equal(testAttachment({ type: 'image/png', size: 2097153 }).key, 'requests.attachment.tooLarge');
  assert.equal(testAttachment(null), null);
});

test('request actions use the seeded date and preserve submitted records outside the allowed transitions', () => {
  const row = { id: 'x', state: 'open', openFrom: '2026-10-01', openUntil: '2026-10-26' };
  const update = updateRequest(row, 'submit', '2026-10-26');
  assert.equal(update.state, 'submitted');
  assert.equal(updateRequest(row, 'submit', '2026-10-27'), null);
  assert.equal(updateRequest({ ...row, state: 'decided' }, 'withdraw', '2026-10-26'), null);
  assert.equal(updateRequest({ ...row, state: 'submitted' }, 'withdraw', '2026-10-26').state, 'open');
  assert.equal(mergeRequests([row], { x: update })[0].state, 'submitted');
});

test('grouped search matches trimmed queries and alerts link to relevant records', () => {
  const item = { terms: ['CS3001', 'Computer Networks'] };
  assert.deepEqual(findMatches([item], ' networks '), [item]);
  assert.deepEqual(findMatches([item], '  '), []);
  assert.equal(alertDestination({
    category: 'attendance-threshold', payload: { courseCode: 'CS3001' }, deliveredAt: '2026-10-26',
  }).to, '/attendance/CS3001');
});
