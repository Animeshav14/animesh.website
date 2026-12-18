import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, defaults, controls } from '../src/data/did.js';
const run = (patch) => simulate({ ...defaults, ...patch });
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, a + ' differs from ' + b);
for (const effect of [0, 7, -4.5]) {
  test('Parallel trends with effect ' + effect, () => near(run({ effect }).estimate, effect));
}
test('Changing levels leaves the estimate unchanged', () => {
  for (const gap of [-15, 0, 15]) near(run({ gap }).estimate, 6);
});
test('Differential trends generate predictable bias', () => {
  for (const start of [2, 4, 9, 10]) near(run({ start, differential: -0.7 }).estimate, 2.5);
});
test('Fixed seed, independent redraw and sample size scaling', () => {
  const a = run({ noise: 10 });
  assert.deepEqual(a, run({ noise: 10 }));
  assert.notDeepEqual(a.rows, run({ noise: 10, seed: 43 }).rows);
  near(a.sampling / 2, run({ noise: 10, size: 200 }).sampling);
});
test('All control limits and counterfactual identities', () => {
  for (let mask = 0; mask < 2 ** controls.length; mask++) {
    const p = {};
    controls.forEach(([key, , min, max], i) => {
      p[key] = mask & (1 << i) ? min : max;
    });
    const { rows, treated, estimate } = run(p);
    let sum = 0;
    for (const r of rows) {
      near(r.treated - r.untreated, r.time >= p.start ? p.effect : 0);
      if (r.time >= p.start) sum += r.predicted;
    }
    near(treated.post - sum / (11 - p.start), estimate);
  }
});
test('Unequal pre/post windows include the intervention in post', () => {
  const { control, treated } = run({ start: 4 });
  assert.deepEqual(control, { pre: 41, post: 46, change: 5 });
  assert.deepEqual(treated, { pre: 49, post: 60, change: 11 });
});
