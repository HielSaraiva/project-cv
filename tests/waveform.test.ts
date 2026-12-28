import assert from 'node:assert/strict';
import test from 'node:test';
import { waveformPoints } from '../src/components/chrono-presentation.ts';

test('IR trace is continuous when tiled and spans the chart exactly', () => {
  const points = waveformPoints([0, 1, 0.5]).split(' ').map(pair => pair.split(',').map(Number));
  assert.deepEqual(points[0], [0, 82]);
  assert.deepEqual(points.at(-1), [240, 82]);
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    const [prevX, prevY] = points[i - 1];
    assert.ok(x >= prevX && (x === prevX || y === prevY));
  }
  assert.equal(waveformPoints([]), '');
});
