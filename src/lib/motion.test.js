import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countFrame, routeDirection } from './motion.js';

test('route motion distinguishes tabs, deeper links, back links and same-route changes', () => {
  assert.equal(routeDirection('/', '/search', 'PUSH'), 'tab');
  assert.equal(routeDirection('/', '/attendance/CS3001', 'PUSH'), 'forward');
  assert.equal(routeDirection('/attendance/CS3001', '/attendance', 'PUSH'), 'back');
  assert.equal(routeDirection('/marks', '/fees', 'POP'), 'back');
  assert.equal(routeDirection('/marks', '/marks', 'REPLACE'), null);
});

test('count-up preserves the exact final display including decimals and zeros', () => {
  assert.equal(countFrame('3.50', 0, 420), '0.00');
  assert.equal(countFrame('3.50', 210, 420), '1.75');
  assert.equal(countFrame('3.50', 421, 420), '3.50');
  assert.equal(countFrame(0, 0, 0), 0);
});
