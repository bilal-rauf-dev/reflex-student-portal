import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.jsx';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';

export function LanguageControl() {
  const { t, locale } = useTranslation();
  const { update } = usePreferences();

  return <SegmentedControl label={t('settings.language')} value={locale}
    options={[
      { value: 'en', label: <span lang="en">{t('settings.language.en')}</span> },
      { value: 'ur', label: <span lang="ur" dir="rtl">{t('settings.language.ur')}</span> },
    ]}
    onChange={(locale) => update({ locale })} />;
}
