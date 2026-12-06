import { useEffect, useState } from 'react';
import { BellOff } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Button } from '../../components/Button/Button.jsx';
import { Toast } from '../../components/Toast/Toast.jsx';
import { Toggle } from '../../components/Toggle/Toggle.jsx';
import { attendanceAlertEnabled, notificationSettingsPatch } from '../../lib/alertPreferences.js';
import { AT_RISK_HEADROOM } from '../../lib/constants.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';

const categories = ['attendance-threshold', 'marks-published', 'fee-due', 'registration-open', 'request-decision'];

export function AlertsSettings({ state }) {
  const { t } = useTranslation();
  const { preferences, update } = usePreferences();
  const { hash } = useLocation();
  const [values, setValues] = useState(() => ({ ...preferences.notifications, 'attendance-threshold': attendanceAlertEnabled(preferences) }));
  const [attendanceEdited, setAttendanceEdited] = useState(false);
  const [toast, setToast] = useState(null);
  const attendanceHash = hash === '#attendance-at-risk';
  const denied = state === 'permission-denied' || globalThis.Notification?.permission === 'denied';

  useEffect(() => {
    if (!attendanceHash) return;
    const target = document.getElementById('attendance-at-risk');
    target?.scrollIntoView({ block: 'nearest' });
    target?.querySelector('button')?.focus({ preventScroll: true });
  }, [attendanceHash]);

  return <>
    <p>{t('notifications.optIn')}</p>
    {denied && <section className="screen-card screen-risk">
      <div className="screen-inline"><BellOff size={24} aria-hidden="true" /><h2>{t('notifications.deniedTitle')}</h2></div>
      <p>{t('notifications.permission.denied')}</p>
    </section>}
    <section className="screen-card">
      {categories.map((category) => (
        <div className="alert-setting" id={category === 'attendance-threshold' ? 'attendance-at-risk' : undefined}
          data-highlight={category === 'attendance-threshold' && attendanceHash || undefined} key={category}>
          <Toggle label={t(category === 'attendance-threshold' ? 'notifications.attendanceRisk' : `notifications.category.${category}`)}
            checked={Boolean(values[category])}
            onChange={(checked) => {
              if (category === 'attendance-threshold') setAttendanceEdited(true);
              setValues((current) => ({ ...current, [category]: checked }));
            }} />
          <p className="type-caption">{t(`notifications.row.${category}`, { threshold: AT_RISK_HEADROOM, days: preferences.feeNoticeDays })}</p>
        </div>
      ))}
    </section>
    <Button className="button--pinned" onClick={() => {
      setToast(update(notificationSettingsPatch(preferences, values, attendanceEdited)) ? 'notifications.saved' : 'notifications.saveIssue');
    }}>{t('common.save')}</Button>
    <Toast message={toast && t(toast)} onDismiss={() => setToast(null)} />
  </>;
}
