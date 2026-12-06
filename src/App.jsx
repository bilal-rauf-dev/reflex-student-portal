import { useLayoutEffect, useRef } from 'react';
import { createHashRouter, Navigate, Outlet, useLocation, useNavigationType, useViewTransitionState } from 'react-router-dom';
import { appSearchId } from './components/AppHeader/AppHeader.jsx';
import { DemoProvider } from './hooks/useScreenState.js';
import { routeDirection } from './lib/motion.js';
import { usePreferences } from './hooks/usePreferences.js';
import { useTranslation } from './hooks/useTranslation.js';
import { DesignSystem } from './modules/design-system/DesignSystem.jsx';
import { critiqueRoutes } from './modules/shell/Alternatives.jsx';
import { GlobalSearch } from './modules/shell/GlobalSearch.jsx';
import { AppShell } from './modules/shell/AppShell.jsx';
import { ShellScreen } from './modules/shell/ShellScreen.jsx';
import { screenById, screens } from './modules/shell/screens.js';
import './styles/shell.css';
import './styles/screens.css';
import './styles/motion.css';

export function App() {
  const { locale, dir } = useTranslation();
  const { preferences } = usePreferences();
  const { pathname, key, state } = useLocation();
  const navigationType = useNavigationType();
  const native = useViewTransitionState(pathname);
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.style.fontSize = preferences.textScale === 2 ? '200%' : preferences.textScale === 1.5 ? '150%' : '';
  }, [locale, dir, preferences.textScale]);

  useLayoutEffect(() => {
    if (previousPath.current !== pathname) {
      const html = document.documentElement;
      html.dataset.routeMotion = routeDirection(previousPath.current, pathname, navigationType);
      html.dataset.routeEngine = native ? 'native' : 'css';
      window.scrollTo(0, 0);
      if (!state?.focusSearch) document.getElementById('screen-content')?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, navigationType, native, state]);

  useLayoutEffect(() => {
    if (pathname === '/search' && state?.focusSearch) {
      document.getElementById(appSearchId)?.focus({ preventScroll: true });
    }
  }, [key, pathname, state]);

  return (
    <DemoProvider><Outlet /></DemoProvider>
  );
}

function screenRoute(screen, options) {
  return {
    path: screen.path,
    handle: { screen },
    element: <ShellScreen screen={screen} {...options} />,
  };
}

const globalSearchScreen = { id: 'search', path: '/search', title: 'search.title', parent: 'S-04', tab: 'search' };

export const router = createHashRouter([{
  element: <App />,
  children: [
    { path: '/design-system', element: <DesignSystem /> },
    { element: <AppShell key="public" publicScreen />, children: screens.filter((screen) => screen.public).map((screen) => screenRoute(screen)) },
    {
      element: <AppShell key="signed-in" />,
      children: [
        screenRoute(globalSearchScreen, { content: GlobalSearch }),
        ...screens.filter((screen) => !screen.public).map((screen) => screenRoute(screen)),
        ...critiqueRoutes.map(({ id, href, title, demoCode, component }) => screenRoute(
          { ...(screenById[id] ?? { id, parent: 'S-04' }), path: href, title, demoCode },
          { content: component, alternate: true },
        )),
      ],
    },
    { path: '*', element: <Navigate to="/" replace /> },
  ],
}], { future: { v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true,
  v7_partialHydration: true, v7_skipActionErrorRevalidation: true } });
