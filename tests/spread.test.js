import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spread, recessions } from '../src/data/yieldSpread.js';
import data from '../src/data/display.json' with { type: 'json' };
test('Original monthly series is intact and the display sample extends it', () => {
  assert.equal(spread.length, 766);
  assert.deepEqual(spread.at(-1), ['2025-10', 0.24]);
  assert.deepEqual(data.spread.slice(0, 766), spread);
  assert.deepEqual(data.recessions.slice(0, recessions.length), recessions);
  data.spread.forEach(([date, value], i) => {
    assert.equal(date, new Date(Date.UTC(1962, i, 1)).toISOString().slice(0, 7));
    assert(value >= -3 && value <= 5);
  });
  assert.deepEqual(data.spread[778], ['2026-11', 0.85]);
});
