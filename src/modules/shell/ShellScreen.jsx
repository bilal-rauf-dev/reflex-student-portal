import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useMotionNavigate as useNavigate } from '../../components/Motion/MotionLink.jsx';
import { BottomNav } from '../../components/BottomNav/BottomNav.jsx';
import { Skeleton } from '../../components/Skeleton/Skeleton.jsx';
import { SearchField } from '../../components/SearchField/SearchField.jsx';
import { TopBar } from '../../components/TopBar/TopBar.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useScreenState } from '../../hooks/useScreenState.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { hasScreenRecords } from '../../lib/screenRecords.js';
import { DemoControls } from './DemoControls.jsx';
import { implemented } from './ScreenContent.jsx';
import { ScreenFeedback, screenLoadingLabel } from './ScreenFeedback.jsx';
import { screenById } from './screens.js';

function InlineSearch() {
  const navigate = useNavigate();
  function submit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('q').trim();
    navigate({ pathname: '/search', search: query ? new URLSearchParams({ q: query }).toString() : '' });
  }

  return <form className="side-search" role="search" onSubmit={submit}>
    <SearchField name="q" submit />
  </form>;
}

export function ShellScreen({ screen, content, alternate }) {
  const { t } = useTranslation();
  const data = useData();
  const params = useParams();
  const code = params.code ?? (alternate ? screen.demoCode : undefined);
  const navigate = useNavigate();
  const { update } = usePreferences();
  const { pathname, search, hash } = useLocation();
  const course = data.courses.find((item) => item.code === code);
  const parentScreen = screenById[screen.parent];
  const parent = alternate && screen.id !== 'ALT' ? { to: '/alt', label: t('alt.title') }
    : parentScreen && { to: parentScreen.path, label: t(parentScreen.title) };
  const searchParams = new URLSearchParams(search);
  const [loadVersion, setLoadVersion] = useState(0);
  const hasRecords = hasScreenRecords(screen.id, data, { ...params, code });
  const state = useScreenState({ hasRecords, loadVersion });
  const Content = content ?? implemented[screen.id];
  const previousState = useRef(state);
  const reveal = previousState.current === 'loading' && state !== 'loading';
  useLayoutEffect(() => { previousState.current = state; }, [state]);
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
      {!showingHome && (screen.id === 'S-01' && state === 'default'
        ? <h1 className="sr-only">{title}</h1>
        : <TopBar title={title} parent={parent} />)}
      <div className={`screen-state-content ${reveal ? 'screen-state-content--enter' : ''}`}>
        {reveal && <div className="screen-state-content__old" aria-hidden="true">
          <Skeleton label={screenLoadingLabel(screen, title, t)} />
        </div>}
        {state === 'loading' && !alternate && screen.id === 'S-06' && code === 'CS3001' &&
          <span className="type-hero headroom-transition headroom-transition-anchor" aria-hidden="true" />}
        <ScreenFeedback screen={screen} state={state} title={title} parent={parent}
          retry={retry} openSaved={() => changeState('offline')} signInAgain={signInAgain} hasRecords={hasRecords}>
          <Content state={state} offline={state === 'offline'} retry={retry} {...params} code={code} key={screen.id === 'search' ? searchParams.get('q') : undefined} />
        </ScreenFeedback>
      </div>
      {screen.id === 'S-19' && <DemoControls />}
    </main>
    {!screen.public && <BottomNav active={screen.tab} section={screen.section} currentPath={pathname}
      search={<InlineSearch />} />}
  </div>;
}
