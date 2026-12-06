import { Route, Routes } from 'react-router-dom';
import { DesignSystem } from './modules/design-system/DesignSystem.jsx';
import { useTranslation } from './hooks/useTranslation.js';

export function App() {
  const { t } = useTranslation();
  return <Routes>
    <Route path="/design-system" element={<DesignSystem />} />
    <Route path="*" element={<main><h1>{t('common.appName')}</h1></main>} />
  </Routes>;
}
