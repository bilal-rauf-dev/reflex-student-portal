import { ChevronLeft } from 'lucide-react';
import { MotionLink as Link } from '../Motion/MotionLink.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';
import './TopBar.css';

export function TopBar({ title, parent, titleId }) {
  const { t } = useTranslation();
  return <header className="topbar">
    {parent && <Link className="topbar__back" to={parent.to} aria-label={t('component.backTo', { parent: parent.label })}>
      <ChevronLeft size={20} aria-hidden="true" />{parent.label}
    </Link>}
    <h1 id={titleId}>{title}</h1>
  </header>;
}
