import assert from 'node:assert/strict';
import { test } from 'node:test';
import { precachePaths } from '../../scripts/precache.mjs';

test('shell precache includes public and hashed assets and skips its build metadata', () => {
  assert.deepEqual(precachePaths(['sw.js', 'logo-mark.png', 'assets/app-qw.js', 'precache.json', 'index.html']),
    ['assets/app-qw.js', 'index.html', 'logo-mark.png']);
});
