import { daysUntil, formatDate } from './dates.js';
import { calculateCGPA, creditsRemaining } from './progress.js';

export function buildAcademicRecords(records, semesters, courses, creditsRequired) {
  const titles = new Map(courses.map(({ code, title }) => [code, title]));
  const terms = new Map(semesters.map((term) => [term.id, term]));
  const groups = new Map();
  for (const item of records) {
    if (!groups.has(item.semesterId)) groups.set(item.semesterId, []);
    groups.get(item.semesterId).push({ ...item, title: titles.get(item.courseCode) });
  }

  let previous = null;
  const running = [];
  const chronology = [...groups.entries()].sort(([a], [b]) =>
    (terms.get(a)?.startDate ?? a).localeCompare(terms.get(b)?.startDate ?? b));
  const summaries = chronology.map(([id, rows]) => {
    running.push(...rows);
    const cgpa = calculateCGPA(running);
    const sgpa = calculateCGPA(rows);
    const delta = cgpa === null || previous === null ? null : cgpa - previous;
    previous = cgpa;
    return { id, label: terms.get(id)?.label ?? id, rows, cgpa, sgpa: sgpa?.toFixed(2),
      delta: delta === null ? null : new Intl.NumberFormat('en', { signDisplay: 'always',
        minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(delta) };
  });
  return { summaries, cgpa: summaries.at(-1)?.cgpa?.toFixed(2), credits: creditsRemaining(records, creditsRequired) };
}

export function testAttachment(file) {
  if (!file) return null;
  const types = ['application/pdf', 'image/jpeg', 'image/png'];
  if (file.type ? !types.includes(file.type) : !/\.(pdf|jpe?g|png)$/i.test(file.name)) {
    return { key: 'requests.fileType' };
  }
  const megabytes = 1024 ** 2;
  if (file.size > 2 * megabytes) {
    return { key: 'requests.attachment.tooLarge', values: { size: `${(file.size / megabytes).toFixed(1)} MB`, limit: '2 MB' } };
  }
  return null;
}

export function mergeRequests(requests, changes = {}) {
  return requests.map((request) => ({ ...request, ...changes[request.id] }));
}

export function updateRequest(request, action, now, attachment = null) {
  const hasTime = daysUntil(request.openUntil, now) >= 0 && daysUntil(request.openFrom, now) <= 0;
  if (action === 'submit' && request.state === 'open' && hasTime) {
    return { state: 'submitted', submittedAt: now, attachment };
  }
  if (action === 'withdraw' && ['submitted', 'under-review'].includes(request.state)) {
    return { state: hasTime ? 'open' : 'not-open', submittedAt: null, attachment: null };
  }
  return null;
}

export function canSubmitRequest(request, now) {
  if (!request) return false;
  return updateRequest(request, 'submit', now) !== null;
}

export function findMatches(items, value) {
  const word = value.trim().toLocaleLowerCase();
  if (!word) return [];
  return items.filter((item) => item.terms.some((term) => term.toLocaleLowerCase().includes(word)));
}

export function alertDestination(notification) {
  const { category, payload } = notification;
  const routes = {
    'attendance-threshold': `/attendance/${payload.courseCode}`,
    'marks-published': `/marks/${payload.courseCode}`,
    'fee-due': '/fees', 'registration-open': '/registration', 'request-decision': `/requests/${payload.requestId}`,
  };
  return { to: routes[category] ?? '/alerts', date: formatDate(notification.deliveredAt) };
}
