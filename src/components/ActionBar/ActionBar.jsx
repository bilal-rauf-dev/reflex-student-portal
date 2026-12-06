import { useLayoutEffect, useRef } from 'react';
import './ActionBar.css';

export function ActionBar({ children, preview = false }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (preview) return undefined;
    const bar = ref.current;
    const main = bar.closest('main');
    if (!main) return undefined;
    const reserve = () => main.style.setProperty('--action-reserve', `${bar.offsetHeight}px`);
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      main.style.removeProperty('--action-reserve');
    };
  }, [preview]);

  return <div className={preview ? 'action-bar action-bar--preview' : 'action-bar'} ref={ref}>
    <div className="action-bar__items">{children}</div>
  </div>;
}
