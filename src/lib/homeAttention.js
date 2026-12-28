import { RISK } from './constants.js';
import { daysUntil, formatDate } from './dates.js';
import { homeAttendanceAnswer } from './attendance.js';

const message = (key, values = {}) => ({ key, values });
const typeOrder = { attendance: 0, fees: 1, registration: 2, marks: 3 };
const tierOrder = { urgent: 0, soon: 1, info: 2 };

/** Build all actionable Home items from supplied records and a supplied clock. */
export function buildHomeAttention({ attendance = [], challans = [], semesters = [], notifications = [],
  courses = [], seenMarks = [], now } = {}) {
  const items = [];
  for (const course of attendance ?? []) {
    if (!course?.code || course.isEmpty || !Number.isFinite(course.headroom) || !course.headline?.values ||
        ![RISK.BELOW, RISK.AT_RISK].includes(course.risk)) continue;
    const suffix = course.headroom === 0 ? 'none' : course.headroom < 0
      ? (course.headroom === -1 ? 'shortOne' : 'short') : (course.headroom === 1 ? 'leftOne' : 'left');
    const values = { count: Math.abs(course.headroom), threshold: course.headline.values.threshold };
    items.push({ id: `attendance:${course.code}`, type: 'attendance',
      tier: course.risk === RISK.BELOW ? 'urgent' : 'soon', order: course.headroom,
      title: course.title ?? course.code, reason: message(`home.attention.attendance.${suffix}`, values), answer: homeAttendanceAnswer(course),
      to: `/attendance/${encodeURIComponent(course.code)}`, actionKey: 'design.sample.checkAttendance',
      shared: course.code === 'CS3001' });
  }

  for (const fee of challans ?? []) {
    if (!fee?.id || !['unpaid', 'overdue'].includes(fee.status)) continue;
    const days = daysUntil(fee.dueDate, now);
    const date = formatDate(fee.dueDate);
    if (days === null || !date || days > 7) continue;
    const values = { date, amount: Number.isFinite(fee.amount) ? fee.amount.toLocaleString('en-PK') : '—', count: Math.abs(days) };
    const reasonKey = days < 0 ? 'home.attention.fee.overdue' : days === 0 ? 'home.attention.fee.today' : 'home.attention.fee.soon';
    items.push({ id: `fees:${fee.id}`, type: 'fees', tier: days < 0 ? 'urgent' : 'soon', order: Math.abs(days),
      titleMessage: message('home.attention.fee.title', { amount: values.amount }),
      reason: message(reasonKey, values), offlineReason: message('home.attention.fee.recorded', values),
      to: '/fees', actionKey: 'home.attention.viewFees' });
  }

  for (const semester of semesters ?? []) {
    const window = semester?.registrationWindow;
    const opensIn = daysUntil(window?.opens, now);
    const closesIn = daysUntil(window?.closes, now);
    if (!semester?.id || opensIn === null || closesIn === null || closesIn < 0 || opensIn > closesIn) continue;
    const closing = closesIn <= 3 || (opensIn <= 0 && closesIn <= 7);
    const opening = opensIn >= 0 && opensIn <= 7;
    if (!closing && !opening) continue;
    const days = closing ? closesIn : opensIn;
    const date = formatDate(closing ? window.closes : window.opens);
    if (!date) continue;
    const values = { count: days, date, semester: semester.label ?? semester.id };
    const prefix = closing ? 'closing' : 'opening';
    items.push({ id: `registration:${semester.id}`, type: 'registration',
      tier: closing && days <= 3 ? 'urgent' : 'soon', order: days,
      titleMessage: message('home.attention.registration.title', values),
      reason: message(`home.attention.registration.${prefix}`, values),
      offlineReason: message(`home.attention.registration.${prefix}Recorded`, values),
      to: '/registration', actionKey: 'home.attention.viewRegistration' });
  }

  for (const notice of notifications ?? []) {
    const code = notice?.payload?.courseCode;
    if (!notice?.id || notice.category !== 'marks-published' || notice.readAt !== null ||
        !code || (seenMarks ?? []).includes(code)) continue;
    const course = (courses ?? []).find((entry) => entry?.code === code);
    const values = { course: course?.title ?? code, assessment: notice.payload.assessment ?? code };
    items.push({ id: `marks:${notice.id}`, type: 'marks', tier: 'info', order: 0,
      title: values.course, reason: message('home.attention.marks', values),
      to: `/marks/${encodeURIComponent(code)}`, actionKey: 'home.attention.viewMarks' });
  }

  return items.sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]
    || typeOrder[a.type] - typeOrder[b.type] || a.order - b.order || a.id.localeCompare(b.id));
}
