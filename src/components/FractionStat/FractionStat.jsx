import { useTranslation } from '../../hooks/useTranslation.js';
import './FractionStat.css';

export function FractionStat({ numerator, denominator, label }) {
  const { t } = useTranslation();
  return <div className="fraction-stat">
    <span className="sr-only">{t('component.fraction', { numerator, denominator })}</span>
    <span className="type-value" dir="ltr" aria-hidden="true">
      <strong className="type-display">{numerator}</strong>/{denominator}
    </span>
    {label && <span className="type-caption">{label}</span>}
  </div>;
}
