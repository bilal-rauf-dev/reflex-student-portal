import { formatDate } from './dates.js';
import { ATTENDANCE_THRESHOLD } from './constants.js';
import { mostUrgentAttendance } from './attendance.js';

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const iso = (value) => value.toISOString().slice(0, 10);
const weekday = (date) => (date.getUTCDay() + 6) % 7;

export function buildCalendar(records, slots, remaining, held, now, locale = 'en') {
  const scheduledDays = new Set(slots.map(({ day }) => day).filter((day) => week.includes(day)));
  const dates = records.map(({ isoDate, ...record }) => ({ ...record, isoDate }));
  const cursor = new Date(`${now}T00:00:00Z`);
  if (scheduledDays.size && !Number.isNaN(cursor.getTime())) {
    for (let index = 0; index < remaining;) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      if (!scheduledDays.has(week[weekday(cursor)])) continue;
      const isoDate = iso(cursor);
      index += 1;
      dates.push({ id: `scheduled-${index}`, number: held + index, isoDate,
        date: formatDate(isoDate), status: 'upcoming' });
    }
  }

  const formatter = new Intl.DateTimeFormat(locale === 'ur' ? 'ur-PK' : 'en', {
    month: 'long', year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn',
  });
  const months = [...new Set(dates.map((entry) => entry.isoDate.slice(0, 7)))].sort();
  return months.map((month) => {
    const current = new Date(`${month}-01T00:00:00Z`);
    const label = formatter.format(current);
    const cells = week.slice(0, weekday(current)).map((_, index) => ({ id: `gap-${index}` }));
    while (iso(current).startsWith(month)) {
      const key = iso(current);
      cells.push({ id: key, day: current.getUTCDate(), records: dates.filter(({ isoDate }) => isoDate === key) });
      current.setUTCDate(current.getUTCDate() + 1);
    }
    return { month, label, cells };
  });
}

export function priorityFeed(dashboard, marksSeen = []) {
  const attendance = mostUrgentAttendance(dashboard.atRisk);
  const marks = dashboard.newMarks.find(({ payload }) => !marksSeen.includes(payload.courseCode));
  const items = [
    attendance ? { id: 'attendance', value: attendance, status: attendance.risk, to: `/attendance/${attendance.code}` } : null,
    dashboard.nextDue ? { id: 'fees', value: dashboard.nextDue, status: 'at-risk', to: '/fees' } : null,
    dashboard.window?.opensIn >= 0 ? { id: 'registration', value: dashboard.registration, status: 'draft', to: '/registration' } : null,
    marks ? { id: 'marks', value: marks.payload, status: 'new', to: `/marks/${marks.payload.courseCode}` } : null,
  ].filter(Boolean);
  const clearLinks = { attendance: '/attendance', fees: '/fees', registration: '/registration', marks: '/marks' };
  return [...items, ...Object.entries(clearLinks).filter(([id]) => !items.some((item) => item.id === id))
    .map(([id, to]) => ({ id, to, status: 'safe' }))];
}

export function attendanceRing(value, threshold = ATTENDANCE_THRESHOLD) {
  return value == null ? null : { value, threshold, stroke: `${value} 100` };
}
