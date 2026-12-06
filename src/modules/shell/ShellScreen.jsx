import { useState } from 'react';
import { Search } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav/BottomNav.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { Input } from '../../components/Input/Input.jsx';
import { TopBar } from '../../components/TopBar/TopBar.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { useScreenState } from '../../hooks/useScreenState.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { hasScreenRecords } from '../../lib/screenRecords.js';
import { DemoControls } from './DemoControls.jsx';
import { ScreenFeedback } from './ScreenFeedback.jsx';
import { implemented } from './ScreenContent.jsx';
import { LanguageControl } from './LanguageControl.jsx';
import { screenById } from './screens.js';

const related = {
  'S-05': [['S-06', '/attendance/CS3001', 'shell.computerNetworks']],
  'S-07': [['S-08', '/marks/CS2006', 'shell.operatingSystems']],
  'S-11': [['S-12']],
  'S-13': [['S-14']],
  'S-15': [['S-16', '/requests/rq-01']],
  'S-17': [['S-18']],
  'S-19': [['S-20'], ['S-18']],
};

function InlineSearch() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  function submit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('q').trim();
    const search = query ? `?${new URLSearchParams({ q: query })}` : '';
    navigate(`/registration/search${search}`);
  }

  return <form className="side-search" role="search" onSubmit={submit}>
    <Input id="sidebar-search" label={t('search.title')} type="search" name="q" />
    <button type="submit" aria-label={t('search.title')} className="side-search__submit">
      <Search size={24} aria-hidden="true" />
    </button>
  </form>;
}

export function ShellScreen({ screen }) {
  const { t } = useTranslation();
  const data = useData();
  const { courses } = data;
  const params = useParams();
  const { code } = params;
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const course = courses.find((item) => item.code === code);
  const parentScreen = screenById[screen.parent];
  const parent = parentScreen && { to: parentScreen.path, label: t(parentScreen.title) };
  const next = screenById[screen.next];
  const searchParams = new URLSearchParams(search);
  const query = searchParams.get('q') ?? '';
  const [loadVersion, setLoadVersion] = useState(0);
  const hasRecords = hasScreenRecords(screen.id, data, params);
  const state = useScreenState({ hasRecords, loadVersion });
  const title = course?.title ?? t(screen.title);
  const Content = implemented[screen.id];
  const isHome = screen.id === 'S-04';
  const showingHome = state === 'default' || (state === 'offline' && hasRecords);

  function retry() {
    if (searchParams.has('state')) {
      searchParams.delete('state');
      navigate({ pathname, search: searchParams.toString() }, { replace: true });
    }
    setLoadVersion((version) => version + 1);
  }

  return <div className={`shell ${screen.public ? 'shell--public' : 'shell--signed-in'}`}>
    <a className="shell__skip button button--primary" href="#screen-content"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById('screen-content').focus();
      }}>{t('shell.skip')}</a>
    <main className="shell__main" id="screen-content" data-screen-id={screen.id} data-screen-state={state} tabIndex={-1}>
      {!(isHome && showingHome) && <TopBar title={title} parent={parent} />}
      {screen.public && !Content && <LanguageControl />}
      <ScreenFeedback screen={screen} state={state} title={title} parent={parent}
        retry={retry} hasRecords={hasRecords}>
        {Content ? <Content state={state} offline={state === 'offline'} retry={retry} {...params} /> : <section className="shell__card">
          <p>{t('shell.placeholder')}</p>
          {screen.id === 'S-12' && <Input underline type="search" label={t('search.title')} key={query}
            defaultValue={query} />}
          {screen.id === 'S-20' && <LanguageControl />}
          {next && <Button to={next.path} className="button--pinned">{t(screen.id === 'S-03' ? 'shell.openDemo' : next.title)}</Button>}
          {related[screen.id]?.map(([id, to, label]) => (
            <Button key={id} variant="secondary" to={to ?? screenById[id].path}>
              {t(label ?? screenById[id].title)}
            </Button>
          ))}
        </section>}
      </ScreenFeedback>
      {screen.id === 'S-19' && <DemoControls />}
    </main>
    {!screen.public && <BottomNav active={screen.tab} section={screen.section} currentPath={pathname}
      search={<InlineSearch />} />}
  </div>;
}
