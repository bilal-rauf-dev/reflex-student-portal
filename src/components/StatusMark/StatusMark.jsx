import { Check, Clock, Dot, OctagonX, Pencil, TriangleAlert } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation.js';
import './StatusMark.css';

const variants = {
  safe: [Check, 'attendance.risk.safe', 'safe'],
  'at-risk': [TriangleAlert, 'attendance.risk.at-risk', 'risk'],
  below: [OctagonX, 'attendance.risk.below-threshold', 'error'],
  new: [Dot, 'component.status.new', 'new'],
  draft: [Pencil, 'component.status.draft', 'neutral'],
  'not-published': [Clock, 'component.status.notPublished', 'neutral'],
  unknown: [Clock, 'attendance.risk.unknown', 'neutral'],
};

export function StatusMark({ status, label: override }) {
  const variant = status === 'below-threshold' ? 'below' : status;
  const [Icon, label, tone] = variants[variant] ?? variants.unknown;
  const { t } = useTranslation();

  return <span className={`status-mark status-mark--${tone}`}>
    <Icon size={16} aria-hidden="true" />{override ?? t(label)}
  </span>;
}
