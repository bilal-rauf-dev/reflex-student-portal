import { useState } from 'react';
import { CalendarDays, ClipboardList, Clock } from 'lucide-react';
import { ActionBar } from '../../components/ActionBar/ActionBar.jsx';
import { BottomNav, primaryNavigation } from '../../components/BottomNav/BottomNav.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { ClassGrid } from '../../components/ClassGrid/ClassGrid.jsx';
import { Countdown } from '../../components/Countdown/Countdown.jsx';
import { CourseRow } from '../../components/CourseRow/CourseRow.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { FractionStat } from '../../components/FractionStat/FractionStat.jsx';
import { Input } from '../../components/Input/Input.jsx';
import { MilestoneBar } from '../../components/MilestoneBar/MilestoneBar.jsx';
import { NeedsAttentionCard } from '../../components/NeedsAttentionCard/NeedsAttentionCard.jsx';
import { OfflineBanner } from '../../components/OfflineBanner/OfflineBanner.jsx';
import { SearchField } from '../../components/SearchField/SearchField.jsx';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.jsx';
import { Skeleton } from '../../components/Skeleton/Skeleton.jsx';
import { Sparkline } from '../../components/Sparkline/Sparkline.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { Tile } from '../../components/Tile/Tile.jsx';
import { Toast } from '../../components/Toast/Toast.jsx';
import { Toggle } from '../../components/Toggle/Toggle.jsx';
import { TopBar } from '../../components/TopBar/TopBar.jsx';
import { useAttendanceHeadroom } from '../../hooks/useAttendance.js';
import { useCourseMarks } from '../../hooks/useMarks.js';
import { useData, useNow } from '../../hooks/DataProvider.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { buildDashboard } from '../../lib/selectors.js';
import { cgpaTrend } from '../../lib/progress.js';
import { checklist, colourTokens, spacing, typeStyles } from './designReference.js';
import './DesignSystem.css';

const variants = ['primary', 'secondary', 'text'];
const buttonStates = ['default', 'pressed', 'disabled', 'loading'];
const inputStates = ['default', 'focused', 'filled', 'error', 'disabled'];
const statuses = ['safe', 'at-risk', 'below', 'new', 'draft', 'not-published', 'unknown'];

function Frame({ name, children }) {
  const { t } = useTranslation();
  return <section className="design-frame" data-component-group={name} aria-label={t(`design.heading.${name}`)}>
    <h2>{t(`design.heading.${name}`)}</h2>
    {children}
  </section>;
}

function Sample({ label, children }) {
  return <div className="design-sample">
    {label && <p className="design-sample__label type-caption">{label}</p>}
    {children}
  </div>;
}

function Palette() {
  const { t } = useTranslation();
  const tokens = getComputedStyle(document.documentElement);
  return <ul className="design-palette">
    {colourTokens.map(([token, ratio]) => (
      <li key={token}>
        <span className="design-swatch" style={{ background: `var(--${token})` }} aria-hidden="true" />
        <div>
          <span className="type-strong" dir="ltr">--{token}</span>
          <p className="type-caption">{t(`design.colour.${token}`)}</p>
          <p><bdi className="type-value">{tokens.getPropertyValue(`--${token}`).trim()}</bdi>
            {' · '}{ratio ? <bdi className="type-value">{ratio}</bdi> : t('design.decorative')}</p>
        </div>
      </li>
    ))}
  </ul>;
}

function Buttons() {
  const { t } = useTranslation();
  return variants.map((variant) => (
    <Sample key={variant} label={t(`design.variant.${variant}`)}>
      <div className="design-sample-grid">
        {buttonStates.map((state) => (
          <Sample key={state} label={t(`design.state.${state}`)}>
            <Button variant={variant} pressedSample={state === 'pressed'} disabled={state === 'disabled'}
              loading={state === 'loading'}>{t('registration.draft.save')}</Button>
          </Sample>
        ))}
      </div>
    </Sample>
  ));
}

function Inputs() {
  const { t } = useTranslation();
  return <>
    {inputStates.map((state) => (
      <Sample key={state} label={t(`design.state.${state}`)}>
        <Input label={t('design.sample.query')} focusedSample={state === 'focused'}
          disabled={state === 'disabled'} defaultValue={state === 'filled' ? 'CS3001' : undefined}
          error={state === 'error' ? t('design.sample.searchError') : undefined} />
      </Sample>
    ))}
    <Sample label={t('design.variant.underline')}>
      <Input underline label={t('design.sample.query')} defaultValue="CS3001" />
    </Sample>
    <Sample label={t('design.variant.password')}>
      <Input type="password" label={t('design.variant.password')} autoComplete="off"
        error={t('design.sample.passwordError')} />
    </Sample>
    <Sample label={t('design.variant.number')}>
      <Input type="number" label={t('marks.target.label')} defaultValue={70} />
    </Sample>
  </>;
}

function DialogSamples() {
  const { t } = useTranslation();
  const [active, setActive] = useState(null);
  return ['confirm', 'destructive'].map((variant) => (
    <Sample key={variant} label={t(`design.variant.${variant}`)}>
      <Dialog open preview variant={variant} title={t('design.sample.dialogTitle')}
        onClose={() => setActive(null)} onConfirm={() => setActive(variant)}>
        <p>{t('design.sample.dialogBody')}</p>
      </Dialog>
      <Button variant="secondary" onClick={() => setActive(variant)}>{t('design.sample.openDialog')}</Button>
      <Dialog open={active === variant} variant={variant} title={t('design.sample.dialogTitle')}
        onClose={() => setActive(null)} onConfirm={() => setActive(null)}>
        <p>{t('design.sample.dialogBody')}</p>
      </Dialog>
    </Sample>
  ));
}

export function DesignSystem() {
  const { t, tm } = useTranslation();
  const data = useData();
  const now = useNow();
  const cn = useAttendanceHeadroom('CS3001');
  const os = useCourseMarks('CS2006', 70);
  const dashboard = buildDashboard(data, now);
  const cgpa = cgpaTrend(data.gradeRecords).filter(({ cgpa }) => cgpa !== null).map(({ cgpa }) => cgpa);
  const [target, setTarget] = useState(70);
  const [searchSample, setSearchSample] = useState(cn.code);
  const [toggles, setToggles] = useState([true, false]);
  const [toast, setToast] = useState(null);
  const attendanceLink = { to: '/attendance/CS3001', label: t('design.sample.checkAttendance') };
  const targets = [60, 70, 80].map((value) => ({ value, label: <bdi className="type-value">{value}</bdi> }));
  targets.push({ value: 'other', label: t('design.sample.other') });
  const classes = cn.lectures.map((lecture, index) => ({
    id: `record-${index}`, number: index + 1, status: lecture.present === 'P' ? 'present' : 'absent',
  })).slice(-11);
  classes.push({ id: 'upcoming', number: cn.held + 1, status: 'upcoming' });

  return <main className="design-system">
    <header className="design-system__header">
      <h1>{t('design.title')}</h1>
      <p>{t('design.intro')}</p>
    </header>
    <div className="design-system__frames">
      <Frame name="colours"><Palette /></Frame>
      <Frame name="type">
        {typeStyles.map(([style, scale, kind]) => (
          <Sample key={style} label={scale}>
            <p className={`type-${style}`}>{kind === 'number'
              ? (style === 'hero' ? os.projection.marksNeeded.needed : cn.attended)
              : t(`design.type.${style}`)}</p>
          </Sample>
        ))}
        <Sample label={t('design.type.urdu')}>
          <p lang="ur" dir="rtl">{t('design.sample.urdu')}</p>
        </Sample>
      </Frame>
      <Frame name="spacing">
        {spacing.map((size) => <div key={size} className="design-space">
          <span style={{ inlineSize: `var(--space-${size})` }} aria-hidden="true" />
          <bdi className="type-value">{t('design.pixels', { size })}</bdi>
        </div>)}
      </Frame>
      <Frame name="button"><Buttons /></Frame>
      <Frame name="input"><Inputs /></Frame>
      <Frame name="search">
        <SearchField />
        <Sample label={t('design.state.filled')}><SearchField value={searchSample} onChange={setSearchSample} /></Sample>
      </Frame>
      <Frame name="status">{statuses.map((status) => <StatusMark key={status} status={status} />)}</Frame>
      <Frame name="segments">
        <SegmentedControl label={t('marks.target.label')} options={targets} value={target} onChange={setTarget} />
        <Sample label={t('settings.language')}>
          <SegmentedControl label={t('settings.language')} value="en" options={[
            { value: 'en', label: t('settings.language.en') }, { value: 'ur', label: t('settings.language.ur') },
          ]} />
        </Sample>
        <Sample label={t('design.state.disabled')}>
          <SegmentedControl label={t('marks.target.label')} options={targets} value={target} disabled />
        </Sample>
      </Frame>
      <Frame name="milestone">
        <MilestoneBar label={t('attendance.title')} value={cn.percent} />
      </Frame>
      <Frame name="classes"><ClassGrid classes={classes} /></Frame>
      <Frame name="fraction">
        <FractionStat numerator={cn.attended} denominator={cn.held} label={t('attendance.title')} />
        <FractionStat numerator={os.totals.earnedWeight} denominator={os.totals.publishedWeight} label={t('marks.title')} />
      </Frame>
      <Frame name="sparkline"><Sparkline label={t('design.sample.cgpa')} values={cgpa} /></Frame>
      <Frame name="toggle">
        {toggles.map((checked, index) => (
          <Toggle key={index} label={t('notifications.category.attendance-threshold')} checked={checked}
            onChange={(value) => setToggles((current) => current.map((item, i) => i === index ? value : item))} />
        ))}
      </Frame>
      <Frame name="toast">
        <Toast preview message={t('design.sample.draftSaved')} onDismiss={() => setToast(null)} />
        <Toast preview message={t('design.sample.draftSaved')}
          onUndo={() => setToast('design.sample.draftRestored')} onDismiss={() => {}} />
        <Button variant="secondary" onClick={() => setToast('design.sample.draftSaved')}>{t('design.sample.showToast')}</Button>
        <Toast message={toast && t(toast)} onDismiss={() => setToast(null)} />
      </Frame>
      <Frame name="dialog"><DialogSamples />
        <Dialog preview open title={t('attendance.fullLog')} variant="sheet" onClose={() => {}}>
          <p>{t('attendance.tapClass')}</p>
        </Dialog>
      </Frame>
      <Frame name="actionBar"><ActionBar preview>
        <Button variant="secondary">{t('attendance.setAlert')}</Button>
        <Button>{t('attendance.fullLog')}</Button>
      </ActionBar></Frame>
      <Frame name="empty">
        <EmptyState icon={Clock} title={t('design.sample.emptyMarks')}
          action={{ to: '/marks', label: t('marks.title') }}>
          {t('marks.empty.course', { course: 'MT1004' })}
        </EmptyState>
      </Frame>
      <Frame name="skeleton"><Skeleton label={t('design.sample.loadingAttendance')} /></Frame>
      <Frame name="offline"><OfflineBanner /></Frame>
      <Frame name="sync"><SyncLabel /></Frame>
      <Frame name="countdown"><Countdown>{tm(dashboard.registration)}</Countdown></Frame>
      <Frame name="tile">
        <div className="design-tiles">
          <Tile to="/attendance" icon={ClipboardList} title={t('attendance.title')} tone="mist-blue" wide status={cn.risk} />
          <Tile to="/registration" icon={CalendarDays} title={t('nav.registration')} tone="mist-cyan" />
          <Tile to="/marks" title={t('marks.title')} />
        </div>
      </Frame>
      <Frame name="rows">
        <CourseRow to={attendanceLink.to} title={cn.title} subtitle={cn.code} status={cn.risk} />
        <CourseRow to="/marks/CS2006" icon={ClipboardList} title={os.title} subtitle={os.code} />
      </Frame>
      <Frame name="attention">
        <NeedsAttentionCard title={cn.title} value={cn.headroom} status={cn.risk} action={attendanceLink}>
          {tm(cn.headline)}
        </NeedsAttentionCard>
      </Frame>
      <Frame name="topbar">
        <Sample label={t('design.variant.root')}><TopBar title={t('attendance.title')} /></Sample>
        <Sample label={t('design.variant.child')}>
          <TopBar title={cn.title} parent={{ to: '/attendance', label: t('attendance.title') }} />
        </Sample>
      </Frame>
      <Frame name="navigation">
        {primaryNavigation.map(({ id, to, label }) => (
          <Sample key={id} label={t(label)}><BottomNav preview="mobile" active={id} currentPath={to} /></Sample>
        ))}
        <Sample label={t('design.variant.sidebar')}>
          <BottomNav preview="sidebar" active="home" section="registration" currentPath="/registration"
            search={<SearchField />} />
        </Sample>
      </Frame>
    </div>
    <section className="design-frame design-checklist" data-component-group="checklist">
      <h2>{t('design.heading.checklist')}</h2>
      <ul>{checklist.map((item) => <li key={item}>
        <label><input type="checkbox" />{t(`design.checklist.${item}`)}</label>
      </li>)}</ul>
    </section>
  </main>;
}
