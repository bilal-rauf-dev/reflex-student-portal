import { useState } from 'react';
import { Search } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav/BottomNav.jsx';
import { Input } from '../../components/Input/Input.jsx';
import { TopBar } from '../../components/TopBar/TopBar.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { useOfflineData } from '../../hooks/useOfflineData.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useScreenState } from '../../hooks/useScreenState.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { hasScreenRecords } from '../../lib/screenRecords.js';
import { DemoControls } from './DemoControls.jsx';
import { PortalSearch } from './PortalSearch.jsx';
import { implemented } from './ScreenContent.jsx';
import { ScreenFeedback } from './ScreenFeedback.jsx';
import { screenById } from './screens.js';

function InlineSearch({ openSearch }) {
  const { t } = useTranslation();
  function submit(event) {
    event.preventDefault();
    openSearch(new FormData(event.currentTarget).get('q').trim());
  }

  return <form className="side-search" role="search" onSubmit={submit}>
    <Input id="sidebar-search" label={t('search.title')} type="search" name="q" />
    <button type="submit" aria-label={t('search.title')} className="side-search__submit">
      <Search size={24} aria-hidden="true" />
    </button>
  </form>;
}

export function ShellScreen({ screen, content, alternate }) {
  const { t } = useTranslation();
  const data = useData();
  const params = useParams();
  const code = params.code ?? (alternate ? screen.demoCode : undefined);
  const navigate = useNavigate();
  const { update } = usePreferences();
  const offlineStatus = useOfflineData();
  const { pathname, search, hash } = useLocation();
  const course = data.courses.find((item) => item.code === code);
  const parentScreen = screenById[screen.parent];
  const parent = alternate && screen.id !== 'ALT' ? { to: '/alt', label: t('alt.title') }
    : parentScreen && { to: parentScreen.path, label: t(parentScreen.title) };
  const searchParams = new URLSearchParams(search);
  const [loadVersion, setLoadVersion] = useState(0);
  const [portalQuery, setPortalQuery] = useState(null);
  const hasRecords = hasScreenRecords(screen.id, data, { ...params, code });
  const state = useScreenState({ hasRecords, loadVersion });
  const Content = content ?? implemented[screen.id];
  const title = alternate ? t(screen.title) : course?.title ?? t(screen.title);
  const showingHome = screen.id === 'S-04' && (state === 'default' || (state === 'offline' && hasRecords));

  function changeState(next) {
    if (next) searchParams.set('state', next);
    else searchParams.delete('state');
    navigate({ pathname, search: searchParams.toString(), hash }, { replace: true });
  }

  function retry() {
    if (searchParams.has('state')) changeState();
    setLoadVersion((version) => version + 1);
  }

  function signInAgain() {
    searchParams.delete('state');
    const query = searchParams.size ? `?${searchParams}` : '';
    update({ rememberedDemo: false });
    navigate('/login', { replace: true, state: { returnTo: pathname + query + hash } });
  }

  return <div className={`shell ${screen.public ? 'shell--public' : 'shell--signed-in'}`}>
    <a className="shell__skip button button--primary" href="#screen-content"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById('screen-content').focus();
      }}>{t('shell.skip')}</a>
    <main className="shell__main" id="screen-content" data-screen-id={screen.id}
      data-screen-state={state} tabIndex={-1}>
      {!showingHome && <TopBar title={title} parent={parent} />}
      <ScreenFeedback screen={screen} state={state} title={title} parent={parent}
        retry={retry} openSaved={() => changeState('offline')} signInAgain={signInAgain} hasRecords={hasRecords}>
        <Content state={state} offline={state === 'offline'} retry={retry} {...params} code={code} />
      </ScreenFeedback>
      {screen.id === 'S-19' && <DemoControls />}
    </main>
    {!screen.public && <BottomNav active={screen.tab} section={screen.section} currentPath={pathname}
      onSearch={() => setPortalQuery('')} search={<InlineSearch openSearch={setPortalQuery} />} />}
    {portalQuery !== null && <PortalSearch firstQuery={portalQuery} offline={state === 'offline' || offlineStatus.isStale}
      close={() => setPortalQuery(null)} />}
  </div>;
}
