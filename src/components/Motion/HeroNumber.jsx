import { useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { countFrame } from '../../lib/motion.js';

export function HeroNumber({ value, shared = false }) {
  const reduced = useReducedMotion();
  const started = useRef(false);
  const display = useRef(null);
  const [visible, setVisible] = useState(value);

  useLayoutEffect(() => {
    if (reduced || !Number.isFinite(Number(value)) || started.current || Number(value) === 0) {
      if (reduced) started.current = true;
      setVisible(value);
      return undefined;
    }

    const duration = Number.parseFloat(getComputedStyle(display.current).getPropertyValue('--dur-slow'));
    if (!duration) return undefined;
    let first;
    let frame;
    setVisible(countFrame(value, 0, duration));
    function tick(time) {
      first ??= time;
      const elapsed = time - first;
      setVisible(countFrame(value, elapsed, duration));
      if (elapsed < duration) frame = requestAnimationFrame(tick);
      else started.current = true;
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced]);

  return <span className={shared ? 'headroom-transition' : undefined} ref={display}>
    <bdi className="type-hero" aria-hidden="true">{reduced ? value : visible}</bdi>
    <bdi className="sr-only">{value}</bdi>
  </span>;
}
