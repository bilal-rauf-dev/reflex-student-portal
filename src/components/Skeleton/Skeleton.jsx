import { useTranslation } from '../../hooks/useTranslation.js';
import './Skeleton.css';

export function Skeleton({ label, children }) {
  const { t } = useTranslation();
  return <div className="skeleton" role="status" aria-busy="true">
    <span className="skeleton__block" aria-hidden="true" />
    <span className="skeleton__line" aria-hidden="true" />
    <p className="type-caption">{label ?? t('component.skeleton.loading')}</p>
    {children && <p>{children}</p>}
  </div>;
}
