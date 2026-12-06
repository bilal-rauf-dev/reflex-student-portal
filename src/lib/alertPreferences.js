const category = 'attendance-threshold';

export function attendanceAlertEnabled(preferences, course) {
  const defaults = Boolean(preferences.notifications?.[category]);
  const courseAlerts = preferences.attendanceCourseAlerts ?? {};
  if (course) return courseAlerts[course] ?? defaults;
  return defaults || Object.values(courseAlerts).includes(true);
}

export function courseAttendanceAlertPatch(preferences, course, enabled) {
  return { attendanceCourseAlerts: { ...preferences.attendanceCourseAlerts, [course]: enabled } };
}

export function notificationSettingsPatch(preferences, value, attendanceEdited) {
  if (attendanceEdited) return { notifications: value, attendanceCourseAlerts: {} };
  return { notifications: { ...value, [category]: Boolean(preferences.notifications?.[category]) } };
}
