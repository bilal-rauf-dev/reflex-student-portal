import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sparklinePoints } from './chart.js';

test('sparkline spans the view box and positions higher grades above lower grades', () => {
  assert.deepEqual(sparklinePoints([0, 2, 4]), [
    { value: 0, x: 20, y: 70 }, { value: 2, x: 120, y: 49 }, { value: 4, x: 220, y: 28 },
  ]);
});

test('a single point is centred and invalid records do not produce coordinates', () => {
  assert.deepEqual(sparklinePoints([4]), [{ value: 4, x: 120, y: 28 }]);
  assert.deepEqual(sparklinePoints([]), []);
  assert.deepEqual(sparklinePoints([5]), []);
  assert.deepEqual(sparklinePoints([null]), []);
});
