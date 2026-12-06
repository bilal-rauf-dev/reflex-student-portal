import assert from 'node:assert/strict';
import { test } from 'node:test';
import { attendanceAlertEnabled, courseAttendanceAlertPatch, notificationSettingsPatch } from './alertPreferences.js';

test('a course-level opt-in appears in settings without opting other courses in', () => {
  const off = { notifications: { 'attendance-threshold': false } };
  const preferences = { ...off, ...courseAttendanceAlertPatch(off, 'CS3001', true) };
  assert.equal(attendanceAlertEnabled(preferences), true);
  assert.equal(attendanceAlertEnabled(preferences, 'CS3001'), true);
  assert.equal(attendanceAlertEnabled(preferences, 'CS2006'), false);
  assert.deepEqual(notificationSettingsPatch(preferences, { 'attendance-threshold': true }, false), off);
  assert.deepEqual(notificationSettingsPatch(preferences, off.notifications, true), { ...off, attendanceCourseAlerts: {} });
});

test('an explicitly disabled course overrides the global preference', () => {
  const preferences = { notifications: { 'attendance-threshold': true }, attendanceCourseAlerts: { CS3001: false } };
  assert.equal(attendanceAlertEnabled(preferences, 'CS3001'), false);
  assert.equal(attendanceAlertEnabled(preferences, 'CS2006'), true);
});
