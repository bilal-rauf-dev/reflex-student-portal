import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { Bell, BellOff } from 'lucide-react';
import { Button } from '../../components/Button/Button.jsx';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { alertDestination } from '../../lib/account.js';

export function Notifications({ state }) {
  const { t } = useTranslation();
  const { notifications, courses } = useData();
  const { preferences, update } = usePreferences();
  const settings = { to: '/settings/notifications', label: t('notifications.settings.screen') };
  if (state === 'empty' || !notifications.length) return <EmptyState icon={BellOff}
    title={t('notifications.empty')} action={settings}>{t('notifications.emptyDetail')}</EmptyState>;

  return <>
    <ul className="screen-list">
      {[...notifications].reverse().map((notification) => {
        const { id, readAt, category, payload } = notification;
        const { to, date } = alertDestination(notification);
        const course = courses.find(({ code }) => code === payload.courseCode);
        const isNew = !readAt && !preferences.readAlerts?.includes(id);
        return <li key={id}><Link className="screen-card screen-record-link" to={to} onClick={() => {
          if (isNew) update({ readAlerts: [...(preferences.readAlerts ?? []), id] });
        }}>
          <div className="screen-between"><strong className="screen-inline"><Bell size={20} aria-hidden="true" />
            {t(`notifications.category.${category}`)}</strong>{isNew && <StatusMark status="new" />}</div>
          {course && <p>{course.title}</p>}
          <bdi className="type-value">{date}</bdi>
        </Link></li>;
      })}
    </ul>
    <Button variant="secondary" to={settings.to}>{settings.label}</Button>
  </>;
}
