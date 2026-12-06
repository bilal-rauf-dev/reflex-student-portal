import { useTranslation } from '../../hooks/useTranslation.js';
import './Skeleton.css';

export function Skeleton({ label }) {
  const { t } = useTranslation();
  return <div className="skeleton" role="status" aria-busy="true">
    <span className="skeleton__block" aria-hidden="true" />
    <span className="skeleton__line" aria-hidden="true" />
    <p className="type-caption">{label ?? t('component.skeleton.loading')}</p>
  </div>;
}
