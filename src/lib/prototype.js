import { daysUntil, formatDate } from './dates.js';
import { checkPrerequisites, detectClashes } from './registration.js';
import { creditsRemaining } from './progress.js';
import { GRADE_POINTS } from './constants.js';

export const demoPassword = 'reflex-demo';

export function validateLogin(roll, password) {
  return { roll: /^\d{2}[A-Z]-\d{4}$/.test(roll), password: password.length >= 8 };
}

export function targetValue(value) {
  if (String(value).trim() === '') return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100 ? number : null;
}

export const roundMark = (value) => value == null ? null : Number(value.toFixed(1));

export function registrationWindow(semesters, now) {
  const dated = semesters.filter((semester) => semester.registrationWindow);
  const active = dated.find(({ registrationWindow: window }) => daysUntil(window.opens, now) <= 0 && daysUntil(window.closes, now) >= 0);
  const upcoming = dated.filter(({ registrationWindow: window }) => daysUntil(window.opens, now) > 0)
    .sort((a, b) => a.registrationWindow.opens.localeCompare(b.registrationWindow.opens))[0];
  const semester = active ?? upcoming ?? dated.find((item) => item.isCurrent);
  const window = semester?.registrationWindow;
  return window && { semester: semester.label, opens: formatDate(window.opens), closes: formatDate(window.closes),
    opensIn: daysUntil(window.opens, now), closesIn: daysUntil(window.closes, now) };
}

export function attendancePresentation(course) {
  if (!course) return null;
  const records = course.lectures.map((lecture, index) => ({
    id: `held-${index}`, number: index + 1, date: formatDate(lecture.date), isoDate: lecture.date,
    month: lecture.date.slice(0, 7), topic: lecture.topic,
    status: lecture.present === true || lecture.present === 'P' ? 'present' : 'absent',
  }));
  const remaining = Math.max(0, course.totalScheduled - course.held);
  const upcoming = Array.from({ length: remaining }, (_, index) => ({
    id: `upcoming-${index}`, number: course.held + index + 1, status: 'upcoming',
  }));
  return {
    ...course, records, recent: records.slice(-12), fullTerm: [...records, ...upcoming], remaining,
    misses: course.headroom === null ? null : Math.max(0, course.headroom),
    shortfall: course.headroom === null ? null : Math.max(0, -course.headroom),
  };
}

export function resolveDraft(catalog, entries, grades, student, challans) {
  const passed = grades.filter(({ grade }) => GRADE_POINTS[grade] > 0).map(({ courseCode }) => courseCode);
  const earned = creditsRemaining(grades, student.creditsRequired)?.earned;
  const feeHold = challans.some(({ registrationHold, status }) => registrationHold && status !== 'paid');
  const byCode = new Map(catalog.map((course) => [course.code, course]));
  const courses = entries.flatMap(({ code, section }) => {
    const course = byCode.get(code);
    const option = course?.sections.find(({ id }) => id === section);
    return option ? [{ ...course, ...option, section }] : [];
  });
  const clashes = detectClashes(courses);

  function check(course, section, against) {
    const missing = checkPrerequisites(course, passed);
    const creditLock = course.minimumCredits != null && earned < course.minimumCredits;
    const other = against.find((item) => detectClashes([item, { ...course, slots: section.slots }]).length);
    const shared = other ? section.slots.filter((slot) => other.slots.some((s) =>
      s.day === slot.day && s.start < slot.end && slot.start < s.end)) : [];
    return { missing, creditLock, earned, other, shared, eligible: !missing.length && !creditLock };
  }

  const rows = courses.map((course) => {
    const against = courses.filter(({ code }) => code !== course.code);
    return {
      ...course, ...check(course, course, against),
      alternatives: course.sections.filter((option) => option.id !== course.section && !check(course, option, against).other),
    };
  });

  const options = catalog.map((course) => {
    const against = courses.filter(({ code }) => code !== course.code);
    const section = course.sections[0];
    const fitting = course.sections.find((option) => !check(course, option, against).other);
    return {
      ...course, section, fitting, ...check(course, section, against),
      added: courses.some(({ code }) => code === course.code),
    };
  });

  return {
    rows, options, clashes, feeHold,
    credits: courses.reduce((sum, course) => sum + course.creditHours, 0),
    canSave: courses.length > 0 && !clashes.length && !feeHold && rows.every(({ eligible }) => eligible),
  };
}

export function matchCatalog(options, query, { elective, fits }) {
  const term = query.trim().toLowerCase();
  return options.filter((course) => (!elective || course.type === 'elective')
    && (!fits || course.fitting)
    && [course.code, course.title].some((text) => text.toLowerCase().includes(term)));
}

export function remainingLoginAttempts(failures) {
  return Math.max(0, 3 - failures);
}

export function amountLabel(amount) {
  return new Intl.NumberFormat('en-PK').format(amount);
}
