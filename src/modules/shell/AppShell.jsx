import { useLayoutEffect, useState } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { AppHeader } from '../../components/AppHeader/AppHeader.jsx';
import { BottomNav } from '../../components/BottomNav/BottomNav.jsx';
import { useMotionNavigate } from '../../components/Motion/MotionLink.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';

export function AppShell({ publicScreen = false }) {
  const { t } = useTranslation();
  const { pathname, search } = useLocation();
  const { screen } = useMatches().at(-1).handle;
  const navigate = useMotionNavigate();
  const searchParams = new URLSearchParams(search);
  const urlQuery = pathname === '/search' ? searchParams.get('q') : null;
  const [query, setQuery] = useState(urlQuery ?? '');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useLayoutEffect(() => {
    if (urlQuery !== null) setQuery(urlQuery);
  }, [urlQuery]);

  function submitSearch(event) {
    event.preventDefault();
    const nextQuery = query.trim();
    const nextParams = pathname === '/search' ? searchParams : new URLSearchParams();
    if (nextQuery) nextParams.set('q', nextQuery);
    else nextParams.delete('q');
    setQuery(nextQuery);
    navigate({ pathname: '/search', search: nextParams.toString() });
  }

  return <div className={`shell ${publicScreen ? 'shell--public' : `shell--signed-in ${sidebarCollapsed ? 'shell--nav-collapsed' : ''}`}`}>
    <a className="shell__skip button button--primary" href="#screen-content"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('screen-content');
        main.scrollIntoView({ block: 'start' });
        main.focus({ preventScroll: true });
      }}>{t('shell.skip')}</a>
    <div className="shell__column">
      {!publicScreen && <AppHeader query={query} onChange={setQuery} onSubmit={submitSearch} searchActive={pathname === '/search'} />}
      <main className="shell__main" id="screen-content" tabIndex={-1}>
        <Outlet key={pathname} context={query} />
      </main>
    </div>
    {!publicScreen && <BottomNav active={screen.tab} section={screen.section} currentPath={pathname}
      collapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed((value) => !value)} />}
  </div>;
}
