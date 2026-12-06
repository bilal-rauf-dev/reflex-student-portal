import { useTranslation } from '../../hooks/useTranslation.js';
import './MilestoneBar.css';

export function MilestoneBar({ label, value, milestone = 80 }) {
  const { t } = useTranslation();
  return (
    <div className="milestone" dir="ltr" style={{ '--milestone': `${milestone}%`, '--value': `${value}%` }}>
      <div className="milestone__track" role="meter" aria-label={label}
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}
        aria-valuetext={t('component.milestone.value', { value, milestone })}>
        <span className="milestone__fill" />
        <span className="milestone__tick" />
      </div>
      <div className="milestone__labels type-caption" aria-hidden="true">
        <span>{t('component.percent', { value: 0 })}</span>
        <span>{t('component.percent', { value: milestone })}</span>
        <span>{t('component.percent', { value: 100 })}</span>
      </div>
    </div>
  );
}
