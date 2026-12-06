import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { BottomNav } from '../../components/BottomNav/BottomNav.jsx';
import { SearchField } from '../../components/SearchField/SearchField.jsx';
import { useMotionNavigate } from '../../components/Motion/MotionLink.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';

function InlineSearch() {
  const navigate = useMotionNavigate();

  function submit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('q').trim();
    navigate({ pathname: '/search', search: query ? new URLSearchParams({ q: query }).toString() : '' });
  }

  return <form role="search" onSubmit={submit}>
    <SearchField name="q" submit />
  </form>;
}

export function AppShell({ publicScreen = false }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { screen } = useMatches().at(-1).handle;

  return <div className={`shell ${publicScreen ? 'shell--public' : 'shell--signed-in'}`}>
    <a className="shell__skip button button--primary" href="#screen-content"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById('screen-content').focus();
      }}>{t('shell.skip')}</a>
    <main className="shell__main" id="screen-content" tabIndex={-1}>
      <Outlet key={pathname} />
    </main>
    {!publicScreen && <BottomNav active={screen.tab} section={screen.section} currentPath={pathname}
      search={<InlineSearch />} />}
  </div>;
}
