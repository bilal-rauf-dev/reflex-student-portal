const tabs = new Set(['/', '/search', '/alerts', '/profile']);
const depth = (path) => path.split('/').filter(Boolean).length;

export function routeDirection(previous, next, action) {
  if (previous === next) return null;
  if (tabs.has(previous) && tabs.has(next)) return 'tab';
  if (action === 'POP' || depth(next) < depth(previous)) return 'back';
  return 'forward';
}

export function countFrame(value, elapsed, duration) {
  if (elapsed >= duration || duration <= 0) return value;
  const target = Number(value);
  const precision = (String(value).split('.')[1] ?? '').length;
  return (target * Math.max(0, elapsed) / duration).toFixed(precision);
}
