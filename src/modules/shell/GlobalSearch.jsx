import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { SearchField } from '../../components/SearchField/SearchField.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { findMatches } from '../../lib/account.js';
import { amountLabel } from '../../lib/prototype.js';
import { glossary } from './Glossary.jsx';

export function GlobalSearch({ offline }) {
  const { t } = useTranslation();
  const { courses, challans, requests } = useData();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const groups = [
    ['search.group.courses', courses.map(({ code, title }) => ({
      id: code, title, to: `/attendance/${code}`, terms: [code, title],
    }))],
    ['fees.title', challans.map(({ id, amount, semesterId, status }) => {
      const title = t('search.challan', { amount: amountLabel(amount), semester: semesterId });
      return { id, title, to: '/fees', terms: [title, semesterId, t('fees.title'), t(`fees.status.${status}`), t('search.challanName')] };
    })],
    ['requests.title', requests.map(({ id, type, courseIds }) => {
      const title = t(`requests.type.${type}`);
      return { id, title, to: `/requests/${id}`, terms: [title, ...courseIds] };
    })],
    ['glossary.title', glossary.map(([id, key]) => {
      const title = t(`glossary.label.${id}`);
      return { id, title, to: `/help#${id}`, terms: [id, key, title] };
    })],
  ].map(([label, rows]) => [label, findMatches(rows, query)]);

  return <div className="screen-stack">
      <SearchField value={query} onChange={setQuery} />
      {offline && <><p>{t('search.offline')}</p><SyncLabel /></>}
      {query.trim() && !groups.some(([, rows]) => rows.length)
        ? <EmptyState title={t('search.empty')}>{t('search.noResultsAction')}</EmptyState>
        : groups.filter(([, rows]) => rows.length).map(([label, rows]) =>
          <section className="screen-stack" key={label}>
            <h3>{t(label)}</h3>
            <ul className="screen-list">{rows.map(({ id, title, to }) => <li key={id}>
              <Link className="screen-link" to={to}>{title}</Link>
            </li>)}</ul>
          </section>)}
      {!groups.some(([, rows]) => rows.length) && <div className="screen-inline">
        {[['/attendance', 'attendance.title'], ['/marks', 'marks.title'], ['/fees', 'fees.title'],
          ['/requests', 'requests.title'], ['/help', 'glossary.title']].map(([to, key]) => (
          <Link className="screen-link" to={to} key={to}>{t(key)}</Link>
        ))}
      </div>}
  </div>;
}
