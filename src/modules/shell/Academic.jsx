import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { FractionStat } from '../../components/FractionStat/FractionStat.jsx';
import { HeroNumber } from '../../components/Motion/HeroNumber.jsx';
import { MilestoneBar } from '../../components/MilestoneBar/MilestoneBar.jsx';
import { Sparkline } from '../../components/Sparkline/Sparkline.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { buildAcademicRecords } from '../../lib/account.js';
import { NON_GRADE_CODES } from '../../lib/constants.js';

function useAcademicRecords() {
  const data = useData();
  return buildAcademicRecords(data.gradeRecords, data.semesters, data.courses, data.student.creditsRequired);
}

export function Transcript() {
  const { t } = useTranslation();
  const { summaries } = useAcademicRecords();
  return <>
    <SyncLabel />
    {[...summaries].reverse().map((semester) => <section className="screen-card" key={semester.id}>
      <h2>{semester.label}</h2>
      {semester.sgpa && <bdi className="type-value">{t('progress.sgpa', { sgpa: semester.sgpa })}</bdi>}
      <ul className="screen-list">
        {semester.rows.map((row) => <li className="screen-record" key={row.courseCode}>
          <div className="screen-stack"><strong><bdi>{row.courseCode}</bdi></strong>{row.title && <span>{row.title}</span>}</div>
          {NON_GRADE_CODES.includes(row.statusCode ?? row.grade)
            ? <StatusMark status="unknown" label={t(`progress.code.${row.statusCode ?? row.grade}`)} />
            : <bdi className="type-value">{row.grade}</bdi>}
        </li>)}
      </ul>
    </section>)}
    <section className="screen-card">
      <h2>{t('progress.legend.title')}</h2>
      <dl className="screen-stack">{NON_GRADE_CODES.map((code) => <div key={code}>
        <dt className="type-strong">{t(`progress.code.${code}`)}</dt>
        <dd>{t(`progress.status.${code === '-' ? 'pending' : code}`)}</dd>
      </div>)}</dl>
    </section>
  </>;
}

export function DegreeProgress() {
  const { t } = useTranslation();
  const { summaries, cgpa, credits } = useAcademicRecords();
  return <>
    <SyncLabel />
    {cgpa && <section className="screen-card">
      <h2>{t('progress.cgpaTitle')}</h2>
      <HeroNumber value={cgpa} />
      <Sparkline values={summaries.flatMap((term) => term.cgpa === null ? [] : [term.cgpa])}
        label={t('design.sample.cgpa')} />
      <ul className="screen-list">
        {summaries.filter((term) => term.delta).map((term) => <li className="screen-record" key={term.id}>
          <span>{term.label}</span><bdi className="type-value">{term.delta}</bdi>
        </li>)}
      </ul>
    </section>}
    {credits && <section className="screen-card">
      <h2>{t('progress.creditTitle')}</h2>
      <FractionStat numerator={credits.earned} denominator={credits.required} label={t('progress.creditEarned')} />
      <MilestoneBar label={t('progress.creditTitle')} value={credits.percentComplete} />
      <p>{t('progress.creditsRemaining', { remaining: credits.remaining })}</p>
    </section>}
    <Link className="screen-link" to="/transcript">{t('shell.transcript')}</Link>
  </>;
}
