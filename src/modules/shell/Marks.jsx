import { useEffect, useState } from 'react';
import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { FractionStat } from '../../components/FractionStat/FractionStat.jsx';
import { HeroNumber } from '../../components/Motion/HeroNumber.jsx';
import { Input } from '../../components/Input/Input.jsx';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { useCourseMarks, useMarksList } from '../../hooks/useMarks.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { roundMark, targetValue } from '../../lib/prototype.js';

export function MarksList() {
  const { t } = useTranslation();
  const { preferences } = usePreferences();
  const { notifications } = useData();
  const rows = useMarksList();

  return <>
    <SyncLabel />
    <p>{t('marks.runningTotal.detail')}</p>
    <ul className="screen-list">
      {rows.map((course) => <li key={course.code}>
        <Link to={`/marks/${course.code}`} className="screen-card screen-record-link">
          <div className="screen-between">
            <strong>{course.title} <bdi>{course.code}</bdi></strong>
            {!preferences.seenMarks?.includes(course.code) && notifications.some(({ category, payload, readAt }) =>
              category === 'marks-published' && readAt === null && payload.courseCode === course.code) && <StatusMark status="new" />}
          </div>
          {course.isEmpty ? <p>{t('marks.screen.emptyTitle')}</p> : <bdi className="type-value">
            {t('marks.screen.summary', { earned: roundMark(course.totals.earnedWeight),
              weight: course.totals.publishedWeight, percent: roundMark(course.totals.percentOfPublished) })}
          </bdi>}
        </Link>
      </li>)}
    </ul>
  </>;
}

export function Projection({ course, target, updated }) {
  const { t, tm } = useTranslation();
  const result = course.projection;
  const points = result?.marksNeeded;
  return <section className="screen-card screen-dark" aria-live="polite">
    {target === null ? <p>{t('marks.screen.pick')}</p> : <>
      <div className="screen-between">
        <h2>{t('marks.screen.target', { target })}</h2>
        {updated > 0 && <span key={updated} className="type-caption screen-updated">{t('marks.screen.updated')}</span>}
      </div>
      {points ? <>
        <div className="screen-inline screen-hero">
          <HeroNumber value={roundMark(points.needed)} />
          <p>{t(course.pending.length === 1 && course.pending[0].name === 'Final'
            ? 'marks.screen.final' : 'marks.screen.remaining', { weight: points.weight })}</p>
        </div>
        <bdi className="type-value">{t('marks.screen.working', {
          target, earned: course.totals.earnedWeight.toFixed(1), needed: roundMark(points.needed),
        })}</bdi>
      </> : <><p>{tm(result?.message)}</p>{result?.nextStep && <p>{tm(result.nextStep)}</p>}</>}
    </>}
  </section>;
}

export function AssessmentRows({ course }) {
  const { t } = useTranslation();
  return <ul className="screen-card screen-list screen-assessments">
    {course.assessments.map((assessment, index) => {
      const unpublished = course.pending.includes(assessment);
      return <li className="screen-record" key={`${assessment.name}-${index}`}>
        <div className="screen-stack">
          <strong>{assessment.name}</strong>
          {unpublished && <span className="type-caption">{t('marks.screen.publisher')}</span>}
        </div>
        {unpublished ? <StatusMark status="not-published" /> :
          <bdi className="type-value">{t('component.fraction', { numerator: assessment.obtainedScore, denominator: assessment.maxScore })}</bdi>}
      </li>;
    })}
  </ul>;
}

export function MarksDetail({ code }) {
  const { t } = useTranslation();
  const { preferences, update } = usePreferences();
  const [selection, setSelection] = useState(70);
  const [custom, setCustom] = useState('');
  const [updated, setUpdated] = useState(0);
  const target = selection === 'other' ? targetValue(custom) : selection;
  const course = useCourseMarks(code, target);

  useEffect(() => {
    if (!course?.isEmpty && code && !preferences.seenMarks?.includes(code)) {
      update({ seenMarks: [...(preferences.seenMarks ?? []), code] });
    }
  }, [course?.isEmpty, code, preferences.seenMarks, update]);

  if (!course || course.isEmpty) return null;
  const options = [60, 70, 80].map((value) => ({ value, label: <bdi className="type-value">{value}</bdi> }));
  options.push({ value: 'other', label: t('design.sample.other') });
  const change = (value) => {
    setSelection(value);
    setUpdated((revision) => revision + 1);
  };

  return <>
    <FractionStat numerator={roundMark(course.totals.earnedWeight)} denominator={course.totals.publishedWeight}
      label={t('marks.screen.published')} />
    <section className="screen-stack">
      <p className="type-strong">{t('marks.screen.aim')}</p>
      <SegmentedControl label={t('marks.target.label')} options={options} value={selection} onChange={change} />
      {selection === 'other' && <Input label={t('marks.target.label')} type="number" value={custom}
        error={custom !== '' && target === null ? t('marks.screen.targetError') : undefined}
        onChange={(e) => { setCustom(e.target.value); setUpdated((revision) => revision + 1); }} />}
    </section>
    <Projection course={course} target={target} updated={updated} />
    <AssessmentRows course={course} />
    <p className="type-caption">{t('marks.screen.estimate')} · <a className="screen-link" href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
    <Button variant="text" to="/help#mca">{t('marks.screen.mca')}</Button>
  </>;
}
