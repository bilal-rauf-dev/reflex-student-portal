import { Check, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation.js';
import './ClassGrid.css';

const labels = {
  present: 'attendance.log.present',
  absent: 'attendance.log.absent',
  upcoming: 'component.class.upcoming',
};

function Square({ status }) {
  const Icon = status === 'present' ? Check : X;
  return <span className={`class-square class-square--${status}`} aria-hidden="true">
    {status !== 'upcoming' && <Icon size={16} />}
  </span>;
}

export function ClassGrid({ classes }) {
  const { t } = useTranslation();
  return <div className="classes">
    <ul className="classes__grid" aria-label={t('component.class.history')}>
      {classes.map(({ id, number, status }) => (
        <li key={id}>
          <Square status={status} />
          <span className="sr-only">{t('component.class.entry', { number, status: t(labels[status]) })}</span>
        </li>
      ))}
    </ul>
    <ul className="classes__legend type-caption" aria-label={t('component.class.legend')}>
      {Object.entries(labels).map(([status, label]) => (
        <li key={status}><Square status={status} />{t(label)}</li>
      ))}
    </ul>
  </div>;
}
