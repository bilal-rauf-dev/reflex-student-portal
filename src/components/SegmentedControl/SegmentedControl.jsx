import { useLayoutEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import './SegmentedControl.css';

export function SegmentedControl({ label, options, value, onChange, disabled = false }) {
  const track = useRef(null);
  const fill = useRef(null);

  useLayoutEffect(() => {
    const root = track.current;
    const tile = fill.current;
    const buttons = [...root.querySelectorAll('button')];

    function measure() {
      const selected = buttons.find((button) => button.getAttribute('aria-pressed') === 'true' && !button.disabled);
      tile.hidden = !selected;
      if (!selected) return;
      tile.style.width = `${selected.offsetWidth}px`;
      tile.style.height = `${selected.offsetHeight}px`;
      tile.style.transform = `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`;
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    buttons.forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [value, options, disabled]);

  return (
    <div ref={track} className="segmented" role="group" aria-label={label}>
      <span ref={fill} className="segmented__fill" aria-hidden="true" />
      {options.map((option) => {
        const selected = option.value === value;
        return <button key={option.value} type="button" aria-pressed={selected}
          disabled={disabled || option.disabled} onClick={() => onChange?.(option.value)}>
          {selected && <Check size={16} aria-hidden="true" />}
          {option.label}
        </button>;
      })}
    </div>
  );
}
