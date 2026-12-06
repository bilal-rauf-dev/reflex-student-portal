import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasScreenRecords } from './screenRecords.js';

const recordedZero = { courseId: 'CS2006', weight: 50, maxScore: 50, obtainedScore: 0, publishedAt: '2026-10-20' };
const pendingFinal = { ...recordedZero, obtainedScore: null, publishedAt: null };
const enrolments = [{ courseId: 'CS2006' }];

test('screen availability treats a published zero as a record and pending grades as empty', () => {
  assert.equal(hasScreenRecords('S-08', { enrolments, assessments: [recordedZero] }, { code: 'CS2006' }), true);
  assert.equal(hasScreenRecords('S-08', { enrolments, assessments: [pendingFinal] }, { code: 'CS2006' }), false);
  assert.equal(hasScreenRecords('S-07', { enrolments, assessments: [pendingFinal] }), false);
});

test('empty collections and unknown route records produce the empty state', () => {
  assert.equal(hasScreenRecords('S-05', { enrolments, lectures: [] }), false);
  assert.equal(hasScreenRecords('S-16', { requests: [{ id: 'rq-01' }] }, { id: 'unknown' }), false);
  assert.equal(hasScreenRecords('S-03', {}), true);
});
