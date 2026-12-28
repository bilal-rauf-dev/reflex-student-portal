import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildHomeAttention } from './homeAttention.js';
import { translate } from './i18n.js';
import { buildAttendanceList, buildDashboard } from './selectors.js';

const now = '2026-10-26';
const course = (code, headroom) => ({ code, title: code, headroom,
  risk: headroom < 0 ? 'below-threshold' : 'at-risk',
  headline: { key: 'attendance.headroom.none', values: { course: code, threshold: 80 } } });
const fee = (id, dueDate, status = 'unpaid') => ({ id, dueDate, status, amount: 100 });
const semester = (id, opens, closes) => ({ id, label: id, registrationWindow: { opens, closes } });
const mark = (id, courseCode, readAt = null) => ({ id, category: 'marks-published', readAt,
  payload: { courseCode, assessment: 'Quiz' } });

test('seeded Home retains the overdue fee while the dashboard has a later next due fee', () => {
  const load = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));
  const data = Object.fromEntries(['student', 'courses', 'lectures', 'enrolments', 'challans', 'semesters',
    'notifications', 'gradeRecords', 'requests'].map((name) => [name, load(name)]));
  const dashboard = buildDashboard(data, now);
  const items = buildHomeAttention({ ...data, now,
    attendance: buildAttendanceList(data.courses, data.lectures, data.enrolments) });
  assert.equal(dashboard.nextDue.id, 'ch-2026F');
  assert.deepEqual(items.slice(0, 2).map(({ id }) => id), ['attendance:EE3009', 'fees:ch-2026F-hostel']);
});

test('orders every qualifying item by tier, type, deadline or headroom, and stable id', () => {
  const input = { now, attendance: [course('C', 1), course('B', -2), course('A', -2), course('D', 0)],
    challans: [fee('later', '2026-10-30'), fee('old', '2026-10-20', 'overdue'),
      fee('new', '2026-10-25'), fee('early', '2026-10-27'), fee('far', '2026-11-03'),
      fee('paid', '2026-10-20', 'paid')],
    semesters: [semester('closing', '2026-10-20', '2026-10-29'),
      semester('opening', '2026-11-02', '2026-11-08'), semester('far', '2026-11-03', '2026-11-10')],
    notifications: [mark('z', 'Z'), mark('a', 'A')] };
  const result = buildHomeAttention(input);
  assert.deepEqual(result.map(({ id }) => id), [
    'attendance:A', 'attendance:B', 'fees:new', 'fees:old', 'registration:closing',
    'attendance:D', 'attendance:C', 'fees:early', 'fees:later', 'registration:opening',
    'marks:a', 'marks:z',
  ]);
  assert.deepEqual(result.map(({ tier }) => tier), ['urgent', 'urgent', 'urgent', 'urgent', 'urgent',
    'soon', 'soon', 'soon', 'soon', 'soon', 'info', 'info']);
  assert.equal(input.attendance[0].code, 'C');
});

test('registration boundaries include today, closing in seven days, and a future window closing in three', () => {
  const items = buildHomeAttention({ now, semesters: [
    semester('today', '2026-10-26', '2026-11-10'),
    semester('seven', '2026-10-20', '2026-11-02'),
    semester('three', '2026-10-27', '2026-10-29'),
    semester('closed', '2026-10-01', '2026-10-25'),
  ] });
  assert.deepEqual(items.map(({ id, tier }) => [id, tier]), [
    ['registration:three', 'urgent'], ['registration:today', 'soon'], ['registration:seven', 'soon'],
  ]);
});

test('seen or read marks are omitted and separate unseen notices remain', () => {
  const items = buildHomeAttention({ now, seenMarks: ['B'], notifications: [mark('a', 'A'), mark('b', 'B'),
    mark('c', 'A'), mark('d', 'D', '2026-10-26')] });
  assert.deepEqual(items.map(({ id }) => id), ['marks:a', 'marks:c']);
});

test('empty and incomplete data do not create false warnings or throw', () => {
  assert.deepEqual(buildHomeAttention(), []);
  assert.deepEqual(buildHomeAttention({ now, attendance: [null, { code: 'A', headroom: -1 }],
    challans: [null, fee('missing-date', null), { id: 'missing-status', dueDate: now }],
    semesters: [null, { id: 'missing-window' }, semester('bad', null, '2026-10-29')],
    notifications: [null, { id: 'incomplete', category: 'marks-published', payload: { courseCode: 'A' } }] }), []);
  assert.deepEqual(buildHomeAttention({ challans: [fee('undated-clock', now)] }), []);
});

test('all item messages and offline alternatives resolve in both locales', () => {
  const items = buildHomeAttention({ now, attendance: [course('A', -1)],
    challans: [fee('overdue', '2026-10-25'), fee('today', now), fee('soon', '2026-10-30')],
    semesters: [semester('closing', '2026-10-20', '2026-10-29'), semester('opening', '2026-11-01', '2026-11-10')],
    notifications: [mark('m', 'A')] });
  for (const locale of ['en', 'ur']) {
    const dictionary = JSON.parse(readFileSync(new URL(`../locales/${locale}.json`, import.meta.url), 'utf8'));
    for (const item of items) {
      for (const msg of [item.reason, item.offlineReason, item.titleMessage, item.answer?.message].filter(Boolean)) {
        const text = translate(dictionary, msg.key, msg.values);
        assert.notEqual(text, msg.key);
        assert.doesNotMatch(text, /\{\w+\}/);
      }
    }
  }
});
