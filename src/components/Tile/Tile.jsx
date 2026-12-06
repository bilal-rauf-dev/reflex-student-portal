import { MotionLink as Link } from '../Motion/MotionLink.jsx';
import { StatusMark } from '../StatusMark/StatusMark.jsx';
import './Tile.css';

export function Tile({ to, icon: Icon, title, children, status, tone = 'surface', wide = false }) {
  return <Link to={to} className={`tile tile--${tone} ${wide ? 'tile--wide' : ''}`}>
    {Icon && <Icon size={24} aria-hidden="true" />}
    <h2>{title}</h2>
    {children && <div className="tile__detail">{children}</div>}
    {status && <StatusMark status={status} />}
  </Link>;
}
