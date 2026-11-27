/** 16-point starburst polygon points (viewBox 0 0 100 100), computed once. */
export const STAR_POINTS = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 === 0 ? 49 : 36;
  const a = (Math.PI * 2 * i) / 32 - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');
