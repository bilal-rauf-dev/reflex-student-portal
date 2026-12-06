import { AttendanceDetail, AttendanceList } from './Attendance.jsx';
import { AlertsSettings } from './AlertsSettings.jsx';
import { Finance } from './Finance.jsx';
import { Glossary } from './Glossary.jsx';
import { Home } from './Home.jsx';
import { Login } from './Login.jsx';
import { MarksDetail, MarksList } from './Marks.jsx';
import { CourseSearch, Planner } from './Registration.jsx';

export const implemented = {
  'S-03': Login, 'S-04': Home, 'S-05': AttendanceList, 'S-06': AttendanceDetail,
  'S-07': MarksList, 'S-08': MarksDetail, 'S-11': Planner, 'S-12': CourseSearch,
  'S-13': Finance, 'S-18': AlertsSettings, 'S-21': Glossary,
};
