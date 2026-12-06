import './Brand.css';

export function Brand({ full = false, className = '' }) {
  const file = full ? 'logo-full.png' : 'logo-mark.png';
  const url = import.meta.env.BASE_URL + file;
  if (full) return <img className={`brand-full ${className}`} src={url} width="2051" height="767" alt="ReFlex" />;

  return <div className={`brand ${className}`}>
    <span className="brand__tile"><img src={url} width="512" height="512" alt="ReFlex" /></span>
    <span className="brand__word" aria-hidden="true">ReFlex</span>
  </div>;
}
