import { useLayoutEffect, useRef } from 'react';
import { createHashRouter, Navigate, Outlet, useLocation, useNavigationType, useViewTransitionState } from 'react-router-dom';
import { DemoProvider } from './hooks/useScreenState.js';
import { routeDirection } from './lib/motion.js';
import { usePreferences } from './hooks/usePreferences.js';
import { useTranslation } from './hooks/useTranslation.js';
import { DesignSystem } from './modules/design-system/DesignSystem.jsx';
import { critiqueRoutes } from './modules/shell/Alternatives.jsx';
import { GlobalSearch } from './modules/shell/GlobalSearch.jsx';
import { ShellScreen } from './modules/shell/ShellScreen.jsx';
import { screenById, screens } from './modules/shell/screens.js';
import './styles/shell.css';
import './styles/screens.css';
import './styles/motion.css';

export function App() {
  const { locale, dir } = useTranslation();
  const { preferences } = usePreferences();
  const { pathname } = useLocation();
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
      document.getElementById('screen-content')?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, navigationType, native]);

  return (
    <DemoProvider><Outlet /></DemoProvider>
  );
}

export const router = createHashRouter([{
  element: <App />,
  children: [
    { path: '/design-system', element: <DesignSystem /> },
    { path: '/search', element: <ShellScreen screen={{ id: 'search', title: 'search.title', parent: 'S-04', tab: 'search' }} content={GlobalSearch} /> },
    ...screens.map((screen) => ({
      path: screen.path, element: <ShellScreen key={screen.id} screen={screen} />,
    })),
    ...critiqueRoutes.map(({ id, href, title, demoCode, component }) => ({
      path: href,
      element: <ShellScreen key={href} screen={{ ...(screenById[id] ?? { id, parent: 'S-04' }), title, demoCode }}
        content={component} alternate />,
    })),
    { path: '*', element: <Navigate to="/" replace /> },
  ],
}], { future: { v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true,
  v7_partialHydration: true, v7_skipActionErrorRevalidation: true } });
