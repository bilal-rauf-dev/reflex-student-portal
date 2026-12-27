import { test } from 'node:test';
import assert from 'node:assert/strict';
import { attendanceRing, buildCalendar, priorityFeed } from './critique.js';

test('calendar keeps split lectures on their shared date and uses the next scheduled weekdays', () => {
  const days = buildCalendar([
    { id: 'a', isoDate: '2026-10-26', status: 'present' }, { id: 'b', isoDate: '2026-10-26', status: 'absent' },
  ], [{ day: 'Wed' }], 2, 2, '2026-10-26');
  assert.equal(days[0].cells.find(({ day }) => day === 26).records.length, 2);
  assert.equal(days[0].cells.find(({ day }) => day === 28).records[0].number, 3);
  assert.equal(days[1].cells.find(({ day }) => day === 4).records[0].status, 'upcoming');
  assert.deepEqual(buildCalendar([], [], 2, 0, '2026-10-26'), []);
});

test('priority pushes actionable entries ahead of all-clear rows and respects opened marks', () => {
  const feed = priorityFeed({ atRisk: [], nextDue: { amount: 50 }, window: { opensIn: 6 },
    registration: {}, newMarks: [{ payload: { courseCode: 'CS2006' } }] }, ['CS2006']);
  assert.deepEqual(feed.map(({ id, status }) => [id, status]), [
    ['fees', 'at-risk'], ['registration', 'draft'], ['attendance', 'safe'], ['marks', 'safe'],
  ]);
  assert.equal(attendanceRing(0).stroke, '0 100');
  assert.equal(attendanceRing(null), null);
});

test('priority feed links to the most urgent attendance warning', () => {
  const atRisk = [{ code: 'CS3001', headroom: 2, risk: 'at-risk' },
    { code: 'EE3009', headroom: -3, risk: 'below-threshold' }];
  const feed = priorityFeed({ atRisk, newMarks: [] });
  assert.equal(feed[0].to, '/attendance/EE3009');
  assert.equal(feed[0].value.headroom, -3);
});
