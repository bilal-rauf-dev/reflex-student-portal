import { ChevronRight } from 'lucide-react';
import { MotionLink as Link } from '../Motion/MotionLink.jsx';
import { StatusMark } from '../StatusMark/StatusMark.jsx';
import './CourseRow.css';

export function CourseRow({ to, icon: Icon, title, subtitle, value, status }) {
  return <Link to={to}
    className={`course-row ${['below', 'below-threshold'].includes(status) ? 'course-row--below' : ''}`}>
    {Icon && <Icon size={24} aria-hidden="true" />}
    <div className="course-row__main">
      <span className="type-strong">{title}</span>
      {subtitle && <span className="course-row__detail type-caption">{subtitle}</span>}
      {status && <StatusMark status={status} />}
    </div>
    {value != null && <bdi className="type-value">{value}</bdi>}
    <ChevronRight size={20} aria-hidden="true" />
  </Link>;
}
