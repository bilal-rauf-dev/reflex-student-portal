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

export function ClassGrid({ classes, onSelect, legend = true }) {
  const { t } = useTranslation();
  return <div className="classes">
    {classes.length > 0 && <ul className={`classes__grid ${onSelect ? 'classes__grid--interactive' : ''}`} aria-label={t('component.class.history')}>
      {classes.map((record) => {
        const { id, number, status } = record;
        const label = t('component.class.entry', { number, status: t(labels[status]) });
        return <li key={id}>{onSelect && status !== 'upcoming'
          ? <button className="classes__button" type="button" aria-label={label} onClick={() => onSelect(record)}>
            <Square status={status} />
          </button>
          : <><Square status={status} /><span className="sr-only">{label}</span></>}
        </li>;
      })}
    </ul>}
    {legend && <ul className="classes__legend type-caption" aria-label={t('component.class.legend')}>
      {Object.entries(labels).map(([status, label]) => (
        <li key={status}><Square status={status} />{t(label)}</li>
      ))}
    </ul>}
  </div>;
}
