import { HeroNumber } from '../Motion/HeroNumber.jsx';
import { Button } from '../Button/Button.jsx';
import { StatusMark } from '../StatusMark/StatusMark.jsx';
import './NeedsAttentionCard.css';

export function NeedsAttentionCard({ title, value, children, status, statusLabel, action, shared = false }) {
  return <section className="attention-card">
    <h2>{title}</h2>
    <div className="attention-card__answer">
      {value != null && <HeroNumber value={value} shared={shared} />}
      <p>{children}</p>
    </div>
    {status && <StatusMark status={status} label={statusLabel} />}
    {action && <Button to={action.to} onClick={action.onClick}
      className="button--pinned">{action.label}</Button>}
  </section>;
}
