import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation.js';
import './Toast.css';

export function Toast({ message, onDismiss, onUndo, actionLabel, preview = false }) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!message || preview || !onDismiss) return;
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [message, onDismiss, preview]);

  if (!message) return null;
  return (
    <div className={`toast ${preview ? 'toast--preview' : ''}`} role="status">
      <Check size={20} aria-hidden="true" />
      <p>{message}</p>
      {onUndo && <button type="button" className="toast__action" onClick={() => {
        onUndo();
        onDismiss?.();
      }}>{actionLabel ?? t('component.toast.undo')}</button>}
      {onDismiss && <button type="button" aria-label={t('common.close')} onClick={onDismiss}>
        <X size={20} aria-hidden="true" />
      </button>}
    </div>
  );
}
