import { useCallback, useState } from 'react';
import { CircleAlert, X } from 'lucide-react';
import { useBlocker, useLocation } from 'react-router-dom';
import { MotionLink as Link, useMotionNavigate as useNavigate } from '../../components/Motion/MotionLink.jsx';
import { ActionBar } from '../../components/ActionBar/ActionBar.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { HeroNumber } from '../../components/Motion/HeroNumber.jsx';
import { SearchField } from '../../components/SearchField/SearchField.jsx';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { Toast } from '../../components/Toast/Toast.jsx';
import { useData, useNow } from '../../hooks/DataProvider.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { matchCatalog, registrationWindow, resolveDraft } from '../../lib/prototype.js';

function useRegistrationDraft() {
  const { registrationCatalog, meta, gradeRecords, student, challans } = useData();
  const { preferences, update } = usePreferences();
  const saved = preferences.savedDraft ?? meta.initialDraft;
  const draft = preferences.workingDraft ?? saved;
  const details = resolveDraft(registrationCatalog, draft, gradeRecords, student, challans);
  return {
    draft, ...details, dirty: JSON.stringify(draft) !== JSON.stringify(saved),
    replace: (entries) => update({ workingDraft: entries }),
    discard: () => update({ workingDraft: saved }),
    save: (offline) => update({ savedDraft: draft, workingDraft: draft, draftQueued: offline }),
    queued: preferences.draftQueued,
  };
}

function Schedule({ slots }) {
  const { t } = useTranslation();
  return <span className="screen-inline type-caption">{slots.map(({ day, start, end }) => (
    <span className="schedule-slot" key={`${day}-${start}`}>
      {t(`registration.day.${day}`)} <bdi className="type-value">{start}–{end}</bdi>
    </span>
  ))}</span>;
}

function DraftLeave({ dirty, discard }) {
  const { t } = useTranslation();
  const blocker = useBlocker(({ nextLocation }) => dirty && !nextLocation.pathname.startsWith('/registration'));
  return <Dialog open={blocker.state === 'blocked'} title={t('registration.leave.title')}
    variant="destructive" cancelLabel={t('registration.leave.stay')} confirmLabel={t('registration.leave.discard')}
    onClose={() => blocker.reset?.()} onConfirm={() => { discard(); blocker.proceed?.(); }}>
    <p>{t('registration.leave.text')}</p>
  </Dialog>;
}

export function Planner({ state, retry }) {
  const { t } = useTranslation();
  const data = useData();
  const now = useNow();
  const window = registrationWindow(data.semesters, now);
  const registration = useRegistrationDraft();
  const { draft, rows, clashes, feeHold, credits, replace, save, dirty, discard, canSave, queued } = registration;
  const [section, setSection] = useState(null);
  const [toast, setToast] = useState(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const dismiss = useCallback(() => setToast(null), []);
  const offline = state === 'offline';
  const empty = state === 'empty' || !rows.length;
  const error = state === 'error' || saveFailed;
  const canEdit = state !== 'disabled';
  const adding = '/registration/search';

  function selectSection(code, id) {
    replace(draft.map((entry) => entry.code === code ? { code, section: id } : entry));
    setSection(null);
  }

  function saveDraft() {
    if (!canSave || !canEdit) return;
    if (state === 'error') retry();
    if (save(offline)) {
      setSaveFailed(false);
      setToast({ key: offline ? 'registration.save.queued' : 'registration.save.done' });
    } else {
      setSaveFailed(true);
    }
  }

  return <>
    <DraftLeave dirty={dirty} discard={discard} />
    <div className="screen-stack">
      {window && <p className="type-strong">{t('registration.term', { semester: window.semester })}</p>}
      {offline ? <p>{t('common.offline.countdownSuppressed')}</p> : window?.opensIn > 0 ? (
        <div className="screen-inline screen-hero"><HeroNumber value={window.opensIn} />
          <p>{t('registration.daysUntil', { date: window.opens })}</p>
        </div>
      ) : window ? <p>{t(window.closesIn >= 0 ? 'registration.openThrough' : 'registration.window.closed',
        { date: window.closes })}</p> : <p>{t('registration.window.notAnnounced')}</p>}
    </div>
    {empty ? <EmptyState title={t('registration.emptyTitle')} action={{ to: adding, label: t('registration.add') }}>
      {t('registration.emptyDetail')}
    </EmptyState> : <section className="screen-card">
      <h2>{t('registration.draft.title')}</h2>
      <p>{t('registration.draftCount', { count: rows.length, credits })}</p>
      <p>{t('registration.draftChecks', { clashes: clashes.length,
        prerequisites: t(rows.every(({ eligible }) => eligible) ? 'registration.prereqOk' : 'registration.prereqProblem'),
        fee: t(feeHold ? 'registration.feeHold' : 'registration.feeClear') })}</p>
      <ul className="screen-list">
        {rows.map((row) => <li key={row.code} className="screen-record">
          <div className="screen-stack">
            <strong>{row.title} <bdi>{row.code}</bdi></strong>
            <Schedule slots={row.slots} />
            <span className="type-caption">{t('registration.section', { section: row.section, credits: row.creditHours })}</span>
            {row.missing.length > 0 && <p>{t('registration.missing', { codes: row.missing.join(', ') })}</p>}
            <StatusMark status={row.other ? 'at-risk' : row.eligible ? 'safe' : 'below'} />
          </div>
          <Button variant="text" disabled={!canEdit} aria-label={t('registration.removeCourse', { course: row.title })}
            onClick={() => { replace(draft.filter(({ code }) => code !== row.code)); setToast({ key: 'registration.removed', undo: draft }); }}>
            <X size={20} aria-hidden="true" />
          </Button>
        </li>)}
      </ul>
    </section>}
    {!empty && rows.filter((row) => row.other).map((row) => <section className="screen-card screen-risk" key={row.code}>
      <h2>{t('registration.clashTitle')}</h2>
      <p>{t('registration.clash.detected', { courseA: row.title, courseB: row.other.title })}</p>
      <Schedule slots={row.shared} />
      <div className="screen-inline">
        <Button disabled={!canEdit} onClick={() => setSection(row)}>{t('registration.otherSections')}</Button>
        <Button variant="text" disabled={!canEdit}
          onClick={() => { replace(draft.filter(({ code }) => code !== row.code)); setToast({ key: 'registration.removed', undo: draft }); }}>
          {t('registration.remove')}
        </Button>
      </div>
    </section>)}
    {feeHold && <section className="screen-card screen-risk">
      <h2>{t('registration.feeHold')}</h2>
      <p>{t('registration.feeHoldDetail')}</p><Button variant="secondary" to="/fees">{t('fees.title')}</Button>
    </section>}
    {error && <section className="screen-card" role="alert">
      <div className="screen-inline"><CircleAlert size={24} aria-hidden="true" /><strong>{t('registration.save.error')}</strong></div>
      <p>{t(saveFailed ? 'registration.save.memory' : 'registration.save.kept')}</p>
      <Button variant="secondary" onClick={canSave ? saveDraft : retry}>{t('common.retry')}</Button>
    </section>}
    {queued && <p role="status">{t('registration.save.queued')}</p>}
    <p>{t('registration.save.hint')}</p>
    <ActionBar>
      {!empty && <Button variant="secondary" to={adding} disabled={!canEdit}>{t('registration.add')}</Button>}
      <Button className="button--pinned" onClick={saveDraft} disabled={empty || !canEdit || !canSave}>
        {t('registration.draft.save')}
      </Button>
    </ActionBar>
    <Dialog variant="sheet" open={Boolean(section)} title={t('registration.otherSections')} onClose={() => setSection(null)}>
      {section?.alternatives.length ? <ul className="screen-list">
        {section.alternatives.map((option) => <li className="screen-record" key={option.id}>
          <div className="screen-stack"><strong>{option.id}</strong><Schedule slots={option.slots} /></div>
          <Button onClick={() => selectSection(section.code, option.id)}>{t('registration.useSection')}</Button>
        </li>)}
      </ul> : <p>{t('registration.noAlternatives')}</p>}
    </Dialog>
    <Toast message={toast && t(toast.key)} onDismiss={dismiss}
      onUndo={toast?.undo ? () => replace(toast.undo) : undefined} />
  </>;
}

export function CourseSearch() {
  const { t } = useTranslation();
  const { search } = useLocation();
  const navigate = useNavigate();
  const { draft, options, replace, dirty, discard } = useRegistrationDraft();
  const [query, setQuery] = useState(() => new URLSearchParams(search).get('q') ?? '');
  const [elective, setElective] = useState(false);
  const [fits, setFits] = useState(false);
  const rows = matchCatalog(options, query, { elective, fits });

  return <>
    <DraftLeave dirty={dirty} discard={discard} />
    <SearchField placeholder={t('search.field.registration')} value={query} onChange={setQuery} />
    <SegmentedControl label={t('registration.filter')} value={elective}
      options={[{ value: false, label: t('registration.all') }, { value: true, label: t('registration.electives') }]}
      onChange={setElective} />
    <label className="screen-check">
      <input type="checkbox" checked={fits} onChange={(e) => setFits(e.target.checked)} />{t('registration.fits')}
    </label>
    <p className="type-caption" aria-live="polite">{t('registration.results', { count: rows.length })}</p>
    {rows.length ? <ul className="screen-list">
      {rows.map((row) => <li key={row.code} className="screen-card">
        <div className="screen-between">
          <strong>{row.title} <bdi>{row.code}</bdi></strong>
          <Button disabled={!row.eligible || row.added} onClick={() => {
            const choice = fits ? row.fitting : row.section;
            replace([...draft, { code: row.code, section: choice.id }]);
            navigate('/registration');
          }}>{t(row.added ? 'registration.added' : row.eligible ? 'registration.addShort' : 'registration.locked')}</Button>
        </div>
        <p>{t('registration.courseType', { type: t(`registration.type.${row.type}`), credits: row.creditHours })}</p>
        <Schedule slots={(fits ? row.fitting : row.section).slots} />
        {row.creditLock && <p>{t('registration.creditLock', { required: row.minimumCredits, earned: row.earned })}{' '}
          <Link className="screen-link" to="/progress">{t('shell.degreeProgress')}</Link></p>}
        {row.missing.length > 0 && <p>{t('registration.missing', { codes: row.missing.join(', ') })}</p>}
        {!fits && row.other && <p>{t('registration.clash.detected', { courseA: row.title, courseB: row.other.title })}</p>}
      </li>)}
    </ul> : <EmptyState title={t('registration.noResults')} action={{ to: '/registration', label: t('registration.title') }}>
      {t('registration.searchHelp')}{' '}<Link className="screen-link" to="/help">{t('glossary.title')}</Link>
    </EmptyState>}
  </>;
}
