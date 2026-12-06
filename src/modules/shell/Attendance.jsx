import { useCallback, useState } from 'react';
import { Check, X } from 'lucide-react';
import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { ActionBar } from '../../components/ActionBar/ActionBar.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { ClassGrid } from '../../components/ClassGrid/ClassGrid.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { FractionStat } from '../../components/FractionStat/FractionStat.jsx';
import { HeroNumber } from '../../components/Motion/HeroNumber.jsx';
import { MilestoneBar } from '../../components/MilestoneBar/MilestoneBar.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { Toggle } from '../../components/Toggle/Toggle.jsx';
import { Toast } from '../../components/Toast/Toast.jsx';
import { useAttendanceHeadroom, useAttendanceList } from '../../hooks/useAttendance.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { attendanceAlertEnabled, courseAttendanceAlertPatch } from '../../lib/alertPreferences.js';
import { AT_RISK_HEADROOM } from '../../lib/constants.js';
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
      <HeroNumber value={row.misses} shared={row.code === 'CS3001'} />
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
  const { preferences, update } = usePreferences();
  const row = attendancePresentation(useAttendanceHeadroom(code));
  const [sheet, setSheet] = useState(null);
  const [enabled, setEnabled] = useState(false);
  const [toast, setToast] = useState(null);
  const dismiss = useCallback(() => setToast(null), []);
  if (!row || row.isEmpty) return null;
  const select = (record) => setToast({ key: 'attendance.classToast', values: { date: record.date, topic: record.topic ?? t('attendance.noTopic') } });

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
    <ActionBar>
      <Button variant="secondary" onClick={() => { setEnabled(attendanceAlertEnabled(preferences, code)); setSheet('alert'); }}>
        {t('attendance.setAlert')}
      </Button>
      <Button onClick={() => setSheet('log')} className="button--pinned">{t('attendance.fullLog')}</Button>
    </ActionBar>
    <Dialog variant="sheet" open={sheet === 'log'} title={t('attendance.fullLog')} onClose={() => setSheet(null)}>
      <ul className="screen-list">
        {row.records.map((record) => <li key={record.id} className="screen-record">
          <span className="type-value">{record.date}</span>
          <span>{record.topic ?? t('attendance.noTopic')}</span>
          <span className="screen-inline">{record.status === 'present' ? <Check size={20} aria-hidden="true" /> : <X size={20} aria-hidden="true" />}
            {t(`attendance.log.${record.status}`)}</span>
        </li>)}
      </ul>
    </Dialog>
    <Dialog variant="sheet" open={sheet === 'alert'} title={t('attendance.setAlert')}
      onClose={() => setSheet(null)} confirmLabel={t('common.save')} onConfirm={() => {
        const saved = update(courseAttendanceAlertPatch(preferences, code, enabled));
        setToast({ key: saved ? (enabled ? 'attendance.alertSet' : 'attendance.alertCleared') : 'notifications.saveIssue',
          values: { course: row.title } });
        setSheet(null);
      }}>
      <div className="screen-stack">
        <p className="type-strong">{row.title}</p>
        <Toggle label={t('notifications.attendanceRisk')} checked={enabled} onChange={setEnabled} />
        <p>{t('attendance.alertThreshold', { count: AT_RISK_HEADROOM })}</p>
        <Button variant="text" to="/settings/notifications#attendance-at-risk">{t('attendance.allAlertSettings')}</Button>
      </div>
    </Dialog>
    <Toast message={toast && t(toast.key, toast.values)} onDismiss={dismiss} />
  </>;
}
