// Balanced repeated cross sections, independent normal shocks in each cell.
// Sampling a cell mean directly gives the same distribution as averaging n draws.
export const defaults = {
  effect: 6,
  gap: 8,
  trend: 1,
  differential: 0,
  start: 6,
  noise: 0,
  size: 50,
  seed: 42,
};
export const controls = [
  ['effect', 'Treatment effect', -12, 12, 0.5],
  ['differential', 'Extra trend in treated group', -2, 2, 0.1],
  ['gap', 'Initial gap', -15, 15, 1],
  ['trend', 'Common trend', -2, 2, 0.25],
  ['start', 'First treated period', 2, 10, 1],
  ['noise', 'Noise (individual SD)', 0, 20, 1],
  ['size', 'People per group per period', 5, 500, 5],
];
function normalGenerator(seed) {
  let state = seed >>> 0;
  function uniform() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return (state + 0.5) / 4294967296;
  }
  return () => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
}

export function simulate({ effect, gap, trend, differential, start, noise, size, seed }) {
  const normal = normalGenerator(seed);
  const shock = () => (normal() * noise) / Math.sqrt(size);
  const rows = Array.from({ length: 10 }, (_, i) => {
    const level = 40 + trend * i;
    const control = level + shock();
    const untreated = level + gap + differential * i + shock();
    return { time: i + 1, control, untreated, treated: untreated + (i + 1 >= start ? effect : 0) };
  });
  function means(group) {
    const mean = (points) => points.reduce((s, r) => s + r[group], 0) / points.length;
    const pre = mean(rows.slice(0, start - 1)),
      post = mean(rows.slice(start - 1));
    return { pre, post, change: post - pre };
  }
  const control = means('control'),
    treated = means('treated');
  const estimate = treated.change - control.change;
  const bias = differential * 5; // Midpoints of the two windows are always five periods apart.
  for (const row of rows) row.predicted = row.control + (treated.pre - control.pre);
  return { rows, control, treated, estimate, bias, sampling: estimate - effect - bias };
}
