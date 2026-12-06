import { useEffect, useId, useRef } from 'react';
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

export function Dialog({
  open, title, children, onClose, onConfirm, confirmLabel, cancelLabel, variant = 'confirm', preview = false,
}) {
  const dialog = useRef(null);
  const id = useId();
  const { t } = useTranslation();

  useEffect(() => {
    if (preview || !open) return;
    const element = dialog.current;
    const previous = document.activeElement;
    element.showModal();
    element.querySelector('[data-dialog-initial], [data-dialog-cancel]')?.focus();
    return () => {
      element.close();
      previous?.focus();
    };
  }, [open, preview]);

  return (
    <dialog ref={dialog} className={`dialog ${preview ? 'dialog--preview' : ''} ${variant === 'sheet' ? 'dialog--sheet' : ''}`}
      open={preview && open ? true : undefined} aria-labelledby={id}
      onKeyDown={preview ? undefined : keepFocusInside}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <h2 id={id}>{title}</h2>
      <div className="dialog__body">{children}</div>
      <div className="dialog__actions">
        <Button variant="secondary" data-dialog-cancel onClick={onClose}>{cancelLabel ?? t(onConfirm ? 'common.cancel' : 'common.close')}</Button>
        {onConfirm && <Button variant={variant === 'destructive' ? 'danger' : 'primary'} onClick={onConfirm}>
          {confirmLabel ?? t('common.confirm')}
        </Button>}
      </div>
    </dialog>
  );
}
