import { sparklinePoints } from '../../lib/chart.js';
import './Sparkline.css';

export function Sparkline({ label, values }) {
  const points = sparklinePoints(values);
  if (!points.length) return null;
  return <svg className="sparkline" role="img"
    aria-label={`${label}: ${values.map((value) => value.toFixed(2)).join(', ')}`} viewBox="0 0 240 78" direction="ltr">
    <polyline points={points.map(({ x, y }) => `${x},${y}`).join(' ')} />
    {points.map(({ x, y, value }, index) => (
      <g key={x}>
        {index === points.length - 1 && <circle cx={x} cy={y} r="3" />}
        <text x={x} y={y - 10}>{value.toFixed(2)}</text>
      </g>
    ))}
  </svg>;
}
