import { useState } from 'react';
import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { ClassGrid } from '../../components/ClassGrid/ClassGrid.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { FractionStat } from '../../components/FractionStat/FractionStat.jsx';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { useAttendanceList } from '../../hooks/useAttendance.js';
import { useData, useNow } from '../../hooks/DataProvider.js';
import { useDashboard } from '../../hooks/useDashboard.js';
import { useCourseMarks } from '../../hooks/useMarks.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { attendanceRing, buildCalendar, priorityFeed } from '../../lib/critique.js';
import { formatDate } from '../../lib/dates.js';
import { amountLabel, attendancePresentation, roundMark } from '../../lib/prototype.js';
import { AssessmentRows, Projection } from './Marks.jsx';
import { screenById } from './screens.js';
import '../../styles/alternatives.css';

const pairs = [
  { id: 'S-04', href: '/alt/home-b', a: '/', title: 'alt.home', component: PriorityFeed },
  { id: 'S-06', href: '/alt/attendance-b', a: '/attendance/CS3001', title: 'alt.attendance', demoCode: 'CS3001', component: CourseSwitcher },
  { id: 'S-08', href: '/alt/marks-b', a: '/marks/CS2006', title: 'alt.marks', demoCode: 'CS2006', component: SliderMarks },
];

export const critiqueRoutes = [
  { id: 'ALT', href: '/alt', title: 'alt.title', component: AlternativesIndex },
  ...pairs,
];

const sections = ['S-05', 'S-07', 'S-11', 'S-13', 'S-09', 'S-10', 'S-15', 'S-21'];
const feedLabels = { attendance: 'attendance.title', fees: 'fees.title', registration: 'registration.title', marks: 'marks.title' };
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function AlternativesIndex() {
  const { t } = useTranslation();
  return <ul className="screen-list">
    {pairs.map(({ id, title, a, href }) => <li className="screen-card" key={id}>
      <h2>{t(title)}</h2>
      <div className="screen-inline">
        <Button variant="secondary" to={a}>{t('alt.versionA')}</Button>
        <Button to={href}>{t('alt.versionB')}</Button>
      </div>
    </li>)}
  </ul>;
}

function PriorityFeed({ offline }) {
  const { t, tm } = useTranslation();
  const { courses } = useData();
  const { preferences } = usePreferences();
  const dashboard = useDashboard();
  const feed = priorityFeed(dashboard, preferences.seenMarks);
  const [browse, setBrowse] = useState(false);

  function line(item) {
    if (!item.value) return t(`alt.clear.${item.id}`);
    switch (item.id) {
      case 'attendance': return tm(item.value.headline);
      case 'fees': return offline ? t('shell.home.recordedDueDate', { date: formatDate(item.value.dueDate) })
        : t(item.value.message.key, { ...item.value.message.values,
          amount: amountLabel(item.value.amount), date: formatDate(item.value.dueDate) });
      case 'registration': return offline ? t('common.offline.countdownSuppressed') : tm(item.value);
      case 'marks': return t('home.marksSummary', {
        course: courses.find(({ code }) => code === item.value.courseCode)?.title ?? item.value.courseCode,
      });
      default: return null;
    }
  }

  return <>
    <header className="screen-stack"><h1>{tm(dashboard.greeting)}</h1><SyncLabel /></header>
    <ul className="screen-list">
      {feed.map((item, index) => <li key={item.id}>
        <Link to={item.to} className={`screen-card screen-record-link ${index === 0 ? 'screen-dark alt-feed-dark' : ''}`}>
          <div className="screen-between">
            <strong>{t(feedLabels[item.id])}</strong><StatusMark status={item.status} />
          </div>
          <p>{line(item)}</p>
        </Link>
      </li>)}
    </ul>
    <Button variant="secondary" onClick={() => setBrowse(true)}>{t('alt.browse')}</Button>
    <Dialog variant="sheet" open={browse} title={t('alt.browse')} onClose={() => setBrowse(false)}>
      <ul className="screen-list">{sections.map((id) => <li key={id}>
        <Link className="screen-link" to={screenById[id].path}>{t(screenById[id].title)}</Link>
      </li>)}</ul>
    </Dialog>
  </>;
}

function CourseSwitcher({ code }) {
  const { t, tm, locale } = useTranslation();
  const { courses } = useData();
  const now = useNow();
  const { preferences } = usePreferences();
  const rows = useAttendanceList();
  const [selected, setSelected] = useState(code);
  const [month, setMonth] = useState(null);
  const row = attendancePresentation(rows.find((item) => item.code === selected));
  const course = courses.find((item) => item.code === selected);
  const calendar = row && course ? buildCalendar(row.records, course.slots ?? [], row.remaining, row.held, now, locale) : [];
  const current = calendar.find((entry) => entry.month === month)
    ?? calendar.find((entry) => entry.month === now.slice(0, 7)) ?? calendar.at(-1);
  const ring = attendanceRing(row?.percent, preferences.attendanceThreshold);

  return <>
    <div className="alt-tabs">
      <SegmentedControl label={t('alt.switchCourse')} value={selected}
        options={rows.map((item) => ({ value: item.code, label: item.code }))}
        onChange={(value) => { setSelected(value); setMonth(null); }} />
    </div>
    {ring ? <>
      <section className="screen-card">
        <h2>{row.title}</h2>
        <div className="attendance-ring" role="img" aria-label={t('component.milestone.value', ring)}>
          <svg viewBox="0 0 132 132" aria-hidden="true">
            <circle className="attendance-ring__track" cx="66" cy="66" r="58" pathLength="100" />
            <circle className="attendance-ring__value" cx="66" cy="66" r="58" pathLength="100" strokeDasharray={ring.stroke} />
          </svg>
          <bdi className="type-display" aria-hidden="true">{t('component.percent', ring)}</bdi>
        </div>
        <p>{tm(row.headline)}</p>
        <StatusMark status={row.risk} />
        <p className="type-caption">{t('common.estimate')} · <a className="screen-link" href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
      </section>
      {current && <section className="screen-card">
        <h2>{current.label}</h2>
        <label className="screen-stack">
          <span>{t('alt.calendarMonth')}</span>
          <select value={current.month} onChange={(event) => setMonth(event.target.value)}>
            {calendar.map((entry) => <option value={entry.month} key={entry.month}>{entry.label}</option>)}
          </select>
        </label>
        <div className="alt-calendar" aria-label={current.label}>
          {week.map((day) => <span className="type-caption" key={day}>{t(`registration.day.${day}`)}</span>)}
          {current.cells.map((cell) => <div key={cell.id} className="alt-calendar__day">
            {cell.day > 0 && <bdi className="type-value">{cell.day}</bdi>}
            {cell.records?.length > 0 && <ClassGrid classes={cell.records} legend={false} />}
          </div>)}
        </div>
        <ClassGrid classes={[]} />
      </section>}
    </> : <EmptyState title={t('attendance.screen.emptyTitle')}>{t('attendance.screen.emptyDetail')}</EmptyState>}
  </>;
}

function SliderMarks({ code }) {
  const { t } = useTranslation();
  const [target, setTarget] = useState(70);
  const course = useCourseMarks(code, target);
  if (!course || course.isEmpty) return <EmptyState title={t('marks.screen.emptyTitle')}>{t('marks.screen.emptyDetail')}</EmptyState>;
  return <>
    <FractionStat numerator={roundMark(course.totals.earnedWeight)} denominator={course.totals.publishedWeight}
      label={t('marks.screen.published')} />
    <label className="screen-stack">
      <span>{t('marks.target.label')} <output className="type-value">{target}</output></span>
      <input className="marks-slider" type="range" min="0" max="100" value={target}
        onChange={(event) => setTarget(Number(event.target.value))} />
    </label>
    <Projection course={course} target={target} />
    <h2>{t('alt.breakdown')}</h2>
    <AssessmentRows course={course} />
    <p className="type-caption">{t('marks.screen.estimate')} · <a className="screen-link" href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
    <Button variant="text" to="/help#mca">{t('marks.screen.mca')}</Button>
  </>;
}
