import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation.js';
import { Button } from '../Button/Button.jsx';
import './Dialog.css';

function keepFocusInside(event) {
  if (event.key !== 'Tab') return;
  const controls = [...event.currentTarget.querySelectorAll(
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
  )].filter((control) => control.tabIndex >= 0 && control.getClientRects().length > 0);
  const first = controls[0];
  if (!first) return;
  const last = controls.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function onScrim(event) {
  if (event.target !== event.currentTarget) return false;
  const rect = event.currentTarget.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX >= rect.right
    || event.clientY < rect.top || event.clientY >= rect.bottom;
}

export function Dialog({
  open, title, children, onClose, onConfirm, confirmLabel, cancelLabel, variant = 'confirm', preview = false,
}) {
  const dialog = useRef(null);
  const scrimPressed = useRef(false);
  const id = useId();
  const { t } = useTranslation();
  const sheet = variant === 'sheet';

  useEffect(() => {
    if (preview || !open) return;
    const element = dialog.current;
    const previous = document.activeElement;
    element.showModal();
    (element.querySelector('[data-dialog-initial]') ?? element.querySelector('[data-dialog-cancel]'))?.focus();
    return () => {
      element.close();
      if (previous?.isConnected) previous.focus();
    };
  }, [open, preview]);

  return (
    <dialog ref={dialog} className={`dialog ${preview ? 'dialog--preview' : ''} ${sheet ? 'dialog--sheet' : ''}`}
      open={preview && open ? true : undefined} aria-labelledby={id}
      onKeyDown={preview ? undefined : keepFocusInside}
      onPointerDown={(event) => { scrimPressed.current = onScrim(event); }}
      onClick={(event) => { if (scrimPressed.current && onScrim(event)) onClose(); }}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <header className="dialog__header">
        {sheet && <span className="dialog__handle" aria-hidden="true" />}
        <h2 id={id}>{title}</h2>
        {sheet && <Button variant="text" data-dialog-cancel aria-label={t('common.close')} onClick={onClose}>
          <X size={24} aria-hidden="true" />
        </Button>}
      </header>
      <div className="dialog__body">{children}</div>
      {(!sheet || onConfirm) && <div className="dialog__actions">
        {!sheet && <Button variant="secondary" data-dialog-cancel onClick={onClose}>
          {cancelLabel ?? t(onConfirm ? 'common.cancel' : 'common.close')}
        </Button>}
        {onConfirm && <Button variant={variant === 'destructive' ? 'danger' : 'primary'} onClick={onConfirm}>
          {confirmLabel ?? t('common.confirm')}
        </Button>}
      </div>}
    </dialog>
  );
}
