import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button/Button.jsx';
import { ClassGrid } from '../../components/ClassGrid/ClassGrid.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { FractionStat } from '../../components/FractionStat/FractionStat.jsx';
import { MilestoneBar } from '../../components/MilestoneBar/MilestoneBar.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { Toast } from '../../components/Toast/Toast.jsx';
import { useAttendanceHeadroom, useAttendanceList } from '../../hooks/useAttendance.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { attendancePresentation } from '../../lib/prototype.js';

export function AttendanceList() {
  const { t } = useTranslation();
  const { preferences } = usePreferences();
  const { attendanceThreshold: threshold } = preferences;
  const courses = useAttendanceList();

  return <>
    <SyncLabel />
    <p>{t('attendance.rule', { threshold })}</p>
    <ul className="screen-list">
      {courses.map(attendancePresentation).map((row) => (
        <li key={row.code}>
          <Link to={`/attendance/${row.code}`} className="screen-card screen-record-link">
            <div className="screen-between">
              <strong>{row.title} <bdi>{row.code}</bdi></strong>
              <StatusMark status={row.isEmpty ? 'unknown' : row.risk} />
            </div>
            {!row.isEmpty && <>
              <div className="screen-inline"><bdi className="type-display">{row.misses}</bdi>
                <span>{row.shortfall ? t('attendance.shortfall', { count: row.shortfall, threshold }) : t('attendance.left')}</span>
              </div>
              <MilestoneBar label={t('attendance.title')} value={row.percent} milestone={threshold} />
              <p className="type-caption">{t('attendance.percentage', { percent: row.percent, held: row.held })}</p>
            </>}
          </Link>
        </li>
      ))}
    </ul>
  </>;
}

export function AttendanceAnswer({ row, threshold }) {
  const { t, tm } = useTranslation();
  return <div className="screen-stack">
    <div className="screen-inline screen-hero">
      <bdi className="type-hero">{row.misses}</bdi>
      <p>{row.misses > 1 ? t('shell.home.headroom', { threshold }) : tm(row.headline)}</p>
    </div>
    <StatusMark status={row.risk} />
    <MilestoneBar label={t('attendance.title')} value={row.percent} milestone={threshold} />
    <FractionStat numerator={row.attended} denominator={row.held} label={t('attendance.attended')} />
    <p>{t('attendance.remaining', { count: row.remaining })}</p>
    <p className="type-caption">{tm(row.projection)}</p>
    <p className="type-caption">{t('common.estimate')} · <a className="screen-link" href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
  </div>;
}

export function AttendanceDetail({ code }) {
  const { t } = useTranslation();
  const { preferences } = usePreferences();
  const row = attendancePresentation(useAttendanceHeadroom(code));
  const [sheet, setSheet] = useState(false);
  const [selected, setSelected] = useState(null);
  const dismiss = useCallback(() => setSelected(null), []);
  if (!row || row.isEmpty) return null;
  const select = (record) => setSelected(record);

  return <>
    <div className="screen-inline type-caption"><bdi>{row.code}</bdi><SyncLabel /></div>
    <div className="attendance-detail">
      <AttendanceAnswer row={row} threshold={preferences.attendanceThreshold} />
      <section className="screen-card">
        <h2 className="attendance-recent">{t('attendance.recent')}</h2>
        <h2 className="attendance-term">{t('attendance.term')}</h2>
        <div className="attendance-recent"><ClassGrid classes={row.recent} onSelect={select} /></div>
        <div className="attendance-term"><ClassGrid classes={row.fullTerm} onSelect={select} /></div>
        <p className="type-caption">{t('attendance.tapClass')}</p>
      </section>
    </div>
    <div className="screen-pin">
      <Button variant="secondary" to="/settings/notifications#attendance-at-risk">{t('attendance.setAlert')}</Button>
      <Button onClick={() => setSheet(true)} className="button--pinned">{t('attendance.fullLog')}</Button>
    </div>
    <Dialog variant="sheet" open={sheet} title={t('attendance.fullLog')} onClose={() => setSheet(false)}>
      <ul className="screen-list">
        {row.records.map((record) => <li key={record.id} className="screen-record">
          <span className="type-value">{record.date}</span>
          <span>{record.topic ?? t('attendance.noTopic')}</span>
          <span>{t(`attendance.log.${record.status}`)}</span>
        </li>)}
      </ul>
    </Dialog>
    <Toast message={selected && t('attendance.classToast', { date: selected.date, topic: selected.topic ?? t('attendance.noTopic') })}
      onDismiss={dismiss} />
  </>;
}
