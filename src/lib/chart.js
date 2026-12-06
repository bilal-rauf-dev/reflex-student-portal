/** Coordinates for a labelled CGPA sparkline in a fixed SVG view box. */
export function sparklinePoints(values) {
  if (!values.length || values.some((value) => !Number.isFinite(value) || value < 0 || value > 4)) return [];
  const [start, end] = [20, 220];
  return values.map((value, index) => ({
    value,
    x: values.length === 1 ? 120 : start + (index / (values.length - 1)) * (end - start),
    y: 70 - (value / 4) * 42,
  }));
}
