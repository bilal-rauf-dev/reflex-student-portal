import { Inbox } from 'lucide-react';
import { Button } from '../Button/Button.jsx';
import './EmptyState.css';

export function EmptyState({ icon: Icon = Inbox, title, children, action }) {
  return <section className="empty-state">
    <Icon size={24} aria-hidden="true" />
    <h2>{title}</h2>
    <p>{children}</p>
    {action && <Button variant="secondary" to={action.to} onClick={action.onClick}>{action.label}</Button>}
  </section>;
}
