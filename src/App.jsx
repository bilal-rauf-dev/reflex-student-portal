import { useTranslation } from './hooks/useTranslation.js';

export function App() {
  const { t } = useTranslation();
  return <main><h1>{t('common.appName')}</h1></main>;
}
