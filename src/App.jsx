import { useLayoutEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { DemoProvider } from './hooks/useScreenState.js';
import { useTranslation } from './hooks/useTranslation.js';
import { DesignSystem } from './modules/design-system/DesignSystem.jsx';
import { ShellScreen } from './modules/shell/ShellScreen.jsx';
import { screens } from './modules/shell/screens.js';
import './styles/shell.css';

export function App() {
  const { locale, dir } = useTranslation();
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (previousPath.current !== pathname) {
      document.getElementById('screen-content')?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <DemoProvider>
      <Routes>
        <Route path="/design-system" element={<DesignSystem />} />
        {screens.map((screen) => (
          <Route key={screen.id} path={screen.path} element={<ShellScreen key={screen.id} screen={screen} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DemoProvider>
  );
}
