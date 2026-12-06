import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import './Toast.css';

export function Toast({ message, onDismiss, onUndo, actionLabel, preview = false }) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const dismissal = useRef(onDismiss);
  const target = useRef(null);
  dismissal.current = onDismiss;

  function close() {
    if (preview || reduced) dismissal.current?.();
    else setLeaving(true);
  }

  useEffect(() => {
    setLeaving(false);
    if (!message || preview || !dismissal.current) return undefined;
    const timer = setTimeout(() => reduced ? dismissal.current?.() : setLeaving(true), 6000);
    return () => clearTimeout(timer);
  }, [message, preview, reduced]);

  useEffect(() => {
    if (!leaving) return undefined;
    const duration = Number.parseFloat(getComputedStyle(target.current).getPropertyValue('--dur-move'));
    const timer = setTimeout(() => dismissal.current?.(), duration);
    return () => clearTimeout(timer);
  }, [leaving]);

  if (!message) return null;
  return (
    <div className={`toast ${preview ? 'toast--preview' : ''} ${leaving ? 'toast--leaving' : ''}`} ref={target} role="status">
      <Check size={20} aria-hidden="true" />
      <p>{message}</p>
      {onUndo && <button type="button" className="toast__action" onClick={() => {
        onUndo();
        close();
      }}>{actionLabel ?? t('component.toast.undo')}</button>}
      {onDismiss && <button type="button" aria-label={t('common.close')} onClick={close}>
        <X size={20} aria-hidden="true" />
      </button>}
    </div>
  );
}
