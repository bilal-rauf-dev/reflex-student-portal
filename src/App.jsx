import { useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from './hooks/useTranslation.js';
import { DesignSystem } from './modules/design-system/DesignSystem.jsx';
import { ShellScreen } from './modules/shell/ShellScreen.jsx';
import { screens } from './modules/shell/screens.js';
import './styles/shell.css';

export function App() {
  const { locale, dir } = useTranslation();
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('screen-content')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <Routes>
      <Route path="/design-system" element={<DesignSystem />} />
      {screens.map((screen) => (
        <Route key={screen.id} path={screen.path} element={<ShellScreen screen={screen} />} />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
