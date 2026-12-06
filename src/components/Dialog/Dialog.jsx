import { useEffect, useId, useRef } from 'react';
import { useTranslation } from '../../hooks/useTranslation.js';
import { Button } from '../Button/Button.jsx';
import './Dialog.css';

export function Dialog({
  open, title, children, onClose, onConfirm, confirmLabel, variant = 'confirm', preview = false,
}) {
  const dialog = useRef(null);
  const id = useId();
  const { t } = useTranslation();

  useEffect(() => {
    if (preview || !open) return;
    const element = dialog.current;
    const previous = document.activeElement;
    element.showModal();
    element.querySelector('[data-dialog-cancel]').focus();
    return () => {
      element.close();
      previous?.focus();
    };
  }, [open, preview]);

  return (
    <dialog ref={dialog} className={`dialog ${preview ? 'dialog--preview' : ''}`}
      open={preview && open ? true : undefined} aria-labelledby={id}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <h2 id={id}>{title}</h2>
      <div className="dialog__body">{children}</div>
      <div className="dialog__actions">
        <Button variant="secondary" data-dialog-cancel onClick={onClose}>{t('common.cancel')}</Button>
        <Button variant={variant === 'destructive' ? 'danger' : 'primary'} onClick={onConfirm}>
          {confirmLabel ?? t('common.confirm')}
        </Button>
      </div>
    </dialog>
  );
}
