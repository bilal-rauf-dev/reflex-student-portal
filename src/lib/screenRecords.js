import { weightedTotal } from './marks.js';

const hasPublishedMarks = (assessments) => weightedTotal(assessments)?.percentOfPublished != null;

/** Screens with a data-backed empty state. Forms and informational screens have content by design. */
export function hasScreenRecords(screenId, data, { code, id } = {}) {
  switch (screenId) {
    case 'S-04':
    case 'S-19':
      return Boolean(data.student);
    case 'S-05':
      return data.lectures.some((lecture) => data.enrolments.some((item) => item.courseId === lecture.courseId));
    case 'S-06':
      return data.enrolments.some((item) => item.courseId === code) &&
        data.lectures.some((lecture) => lecture.courseId === code);
    case 'S-07':
      return data.enrolments.some(({ courseId }) =>
        hasPublishedMarks(data.assessments.filter((assessment) => assessment.courseId === courseId)));
    case 'S-08':
      return data.enrolments.some((item) => item.courseId === code) &&
        hasPublishedMarks(data.assessments.filter((assessment) => assessment.courseId === code));
    case 'S-09':
    case 'S-10':
      return data.gradeRecords.length > 0;
    case 'S-11':
      return data.semesters.some((semester) => semester.isCurrent);
    case 'S-12':
      return data.courses.length > 0;
    case 'S-13':
    case 'S-14':
      return data.challans.length > 0;
    case 'S-15':
      return data.requests.length > 0;
    case 'S-16':
      return data.requests.some((request) => request.id === id);
    case 'S-17':
      return data.notifications.length > 0;
    default:
      return true;
  }
}
