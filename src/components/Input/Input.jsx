import { useId, useState } from 'react';
import { CircleAlert, Eye, EyeOff } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation.js';
import './Input.css';

export function Input({
  label, id, type = 'text', error, hint, underline = false, focusedSample = false, disabled,
  'aria-describedby': describedBy, ...props
}) {
  const { t } = useTranslation();
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const PasswordIcon = visible ? EyeOff : Eye;
  const descriptions = [describedBy, hint && `${fieldId}-hint`, error && `${fieldId}-error`]
    .filter(Boolean).join(' ');
  const numberProps = type === 'number' ? { min: 0, max: 100, inputMode: 'decimal' } : {};

  return (
    <div className={underline ? 'field field--underline' : 'field'}
      data-focused-sample={focusedSample || undefined}>
      <label className="type-strong" htmlFor={fieldId}>{label}</label>
      <div className="field__control">
        <input {...numberProps} {...props} id={fieldId} type={visible && isPassword ? 'text' : type}
          disabled={disabled} aria-invalid={Boolean(error) || undefined}
          aria-describedby={descriptions || undefined} />
        {isPassword && (
          <button type="button" className="field__reveal" disabled={disabled}
            aria-label={t(visible ? 'component.input.hidePassword' : 'component.input.showPassword')}
            onClick={() => setVisible((wasVisible) => !wasVisible)}>
            <PasswordIcon size={20} aria-hidden="true" />
          </button>
        )}
      </div>
      {error && <p id={`${fieldId}-error`} className="field__error type-caption" role="alert">
        <CircleAlert size={16} aria-hidden="true" />{error}
      </p>}
      {hint && <p id={`${fieldId}-hint`} className="field__hint type-caption">{hint}</p>}
    </div>
  );
}
