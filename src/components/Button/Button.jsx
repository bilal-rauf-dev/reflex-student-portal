import { MotionLink as Link } from '../Motion/MotionLink.jsx';
import './Button.css';

export function Button({
  children, variant = 'primary', loading = false, disabled = false, pressedSample = false,
  to, className = '', type = 'button', ...props
}) {
  const classes = `button button--${variant} ${className}`;
  if (to && !disabled && !loading) return <Link to={to} className={classes} {...props}>{children}</Link>;

  return (
    <button {...props} type={type} className={classes} disabled={disabled}
      aria-busy={loading || undefined} aria-disabled={loading || undefined}
      data-pressed-sample={pressedSample || undefined}
      onClick={loading ? (event) => event.preventDefault() : props.onClick}>
      {loading && <span className="button__spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
