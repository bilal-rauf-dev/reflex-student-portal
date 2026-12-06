import { DegreeProgress, Transcript } from './Academic.jsx';
import { AttendanceDetail, AttendanceList } from './Attendance.jsx';
import { AlertsSettings } from './AlertsSettings.jsx';
import { Finance } from './Finance.jsx';
import { Glossary } from './Glossary.jsx';
import { Home } from './Home.jsx';
import { Login } from './Login.jsx';
import { MarksDetail, MarksList } from './Marks.jsx';
import { Notifications } from './Notifications.jsx';
import { Payment } from './Payment.jsx';
import { Profile, DisplaySettings } from './Profile.jsx';
import { CourseSearch, Planner } from './Registration.jsx';
import { RequestDetail, RequestsInbox } from './Requests.jsx';
import { Onboarding, Splash } from './Welcome.jsx';

export const implemented = {
  'S-01': Splash, 'S-02': Onboarding, 'S-03': Login, 'S-04': Home,
  'S-05': AttendanceList, 'S-06': AttendanceDetail, 'S-07': MarksList, 'S-08': MarksDetail,
  'S-09': Transcript, 'S-10': DegreeProgress, 'S-11': Planner, 'S-12': CourseSearch,
  'S-13': Finance, 'S-14': Payment, 'S-15': RequestsInbox, 'S-16': RequestDetail,
  'S-17': Notifications, 'S-18': AlertsSettings, 'S-19': Profile, 'S-20': DisplaySettings, 'S-21': Glossary,
};
