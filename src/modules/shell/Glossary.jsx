import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { SearchField } from '../../components/SearchField/SearchField.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';
import { LanguageControl } from './LanguageControl.jsx';

export const glossary = [
  ['mca', 'MCA', '/marks/CS2006'], ['clo', 'CLO', '/transcript'], ['plo', 'PLO', '/progress'],
  ['credits', 'CrErnd', '/progress'], ['i', 'I', '/transcript'], ['w', 'W', '/transcript'],
  ['n', 'N', '/transcript'], ['dash', '-', '/transcript'], ['challan', 'Challan', '/fees'],
];

export function Glossary() {
  const { t } = useTranslation();
  const { hash } = useLocation();
  const wanted = hash.slice(1);
  const [query, setQuery] = useState('');
  const [opened, setOpened] = useState(wanted);
  const term = query.trim().toLowerCase();
  useEffect(() => {
    if (!wanted) return;
    setOpened(wanted);
    document.getElementById(wanted)?.scrollIntoView({ block: 'nearest' });
  }, [wanted]);

  const rows = glossary.filter(([id]) => !term || [t(`glossary.label.${id}`), t(`glossary.example.${id}`)]
    .some((value) => value.toLowerCase().includes(term)));

  return <>
    <p>{t('glossary.intro')}</p><LanguageControl />
    <SearchField placeholder={t('glossary.query')} value={query} onChange={setQuery} />
    {rows.length ? <div className="screen-list">
      {rows.map(([id, key, to]) => <details className="screen-card glossary-item" id={id} key={id} open={opened === id}>
        <summary onClick={(event) => {
          event.preventDefault();
          setOpened((current) => current === id ? '' : id);
        }}>{t(`glossary.label.${id}`)}</summary>
        <p>{t(['I', 'W', 'N', '-'].includes(key) ? `progress.status.${key === '-' ? 'pending' : key}` : `glossary.${key}`)}</p>
        <p>{t(`glossary.example.${id}`)}</p>
        <Link className="screen-link" to={to}>{t(`glossary.used.${id}`)}</Link>
      </details>)}
    </div> : <p role="status">{t('glossary.empty')}</p>}
  </>;
}
