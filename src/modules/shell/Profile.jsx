import { useState } from 'react';
import { useMotionNavigate as useNavigate } from '../../components/Motion/MotionLink.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { formatDate } from '../../lib/dates.js';
import { LanguageControl } from './LanguageControl.jsx';

export function Profile() {
  const { t } = useTranslation();
  const { student } = useData();
  const { preferences, reset, update } = usePreferences();
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState({});
  const [signOut, setSignOut] = useState(false);

  function clearAndLeave() {
    reset();
    update({ locale: preferences.locale, seenOnboarding: preferences.seenOnboarding, textScale: preferences.textScale });
    navigate('/login', { replace: true });
  }

  const fields = [['cnic', student.contact.cnic], ['birth', formatDate(student.contact.dateOfBirth)], ['mobile', student.contact.mobile]];
  return <>
    <section className="screen-card">
      <h2>{student.name}</h2>
      <p><bdi>{student.rollNumber}</bdi> · {student.programme} · {student.section}</p>
      <p>{t('profile.revealHint')}</p>
      <dl className="screen-list">{fields.map(([id, value]) => (
        <div className="screen-record" key={id}>
          <div className="screen-stack">
            <dt className="type-strong">{t(`profile.field.${id}`)}</dt>
            <dd>{revealed[id] ? <bdi className="type-value">{value}</bdi> : t('profile.masked')}</dd>
          </div>
          <Button variant="text" aria-expanded={Boolean(revealed[id])}
            aria-label={t(revealed[id] ? 'profile.hideField' : 'profile.revealField', { field: t(`profile.field.${id}`) })}
            onClick={() => setRevealed((current) => ({ ...current, [id]: !current[id] }))}>
            {t(revealed[id] ? 'common.hide' : 'common.reveal')}
          </Button>
        </div>
      ))}</dl>
    </section>
    <div className="screen-inline">
      <Button variant="secondary" to="/settings/display">{t('shell.displaySettings')}</Button>
      <Button variant="secondary" to="/settings/notifications">{t('notifications.settings.screen')}</Button>
      <Button variant="text" onClick={() => setSignOut(true)}>{t('profile.signOut')}</Button>
    </div>
    <Dialog open={signOut} variant="destructive" title={t('profile.signOutTitle')} confirmLabel={t('profile.signOut')}
      onClose={() => setSignOut(false)} onConfirm={clearAndLeave}><p>{t('profile.signOutDetail')}</p></Dialog>
  </>;
}

export function DisplaySettings() {
  const { t } = useTranslation();
  const { preferences, update } = usePreferences();
  return <>
    <section className="screen-card">
      <h2>{t('settings.language')}</h2>
      <LanguageControl />
    </section>
    <section className="screen-card">
      <h2>{t('settings.textSize')}</h2>
      <SegmentedControl label={t('settings.textSize')} value={preferences.textScale}
        onChange={(textScale) => update({ textScale })}
        options={[[1, 100], [1.5, 150], [2, 200]].map(([value, percent]) => ({
          value, label: <bdi className="type-value">{t('component.percent', { value: percent })}</bdi>,
        }))} />
      <p>{t('settings.textPreview')}</p>
    </section>
  </>;
}
