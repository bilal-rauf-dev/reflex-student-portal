import { useTranslation } from '../../hooks/useTranslation.js';
import './Toggle.css';

export function Toggle({ label, checked, onChange, disabled = false }) {
  const { t } = useTranslation();
  return (
    <button className="toggle" type="button" role="switch" aria-checked={checked} aria-label={label}
      disabled={disabled} onClick={() => onChange?.(!checked)}>
      <span>{label}</span>
      <span className="toggle__value" aria-hidden="true">
        {t(checked ? 'component.toggle.on' : 'component.toggle.off')}
        <span className="toggle__track" />
      </span>
    </button>
  );
}
