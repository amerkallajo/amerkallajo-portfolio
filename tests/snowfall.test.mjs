import test from 'node:test';
import assert from 'node:assert/strict';
import { scatter, snowPosition } from '../src/pages/Portfolio/snowfall.js';

function sampleCloud() {
  let seed = 41;
  return scatter(48, 390, 844, () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  });
}

test('icons start scattered, then drift in different directions at independent speeds', () => {
  const flakes = sampleCloud();
  const positions = time => flakes.map(flake => snowPosition(flake, time, 390, 844, 43, 22));
  const start = positions(0);
  const next = positions(1);
  assert.deepEqual(positions(0), start, 'redrawing a paused frame must not reroll the cloud');
  assert.ok(new Set(start.map(p => Math.round(p.x))).size > 30);
  const across = next.map((p, i) => p.x - start[i].x);
  assert.ok(across.some(dx => dx < -5) && across.some(dx => dx > 5));
  const down = next.map((p, i) => Math.round((p.y - start[i].y + 844) % 844));
  assert.ok(new Set(down).size > 16);
});

test('each flake descends smoothly and re-enters at a new horizontal position', () => {
  for (const flake of sampleCloud()) {
    const at = time => snowPosition(flake, time, 390, 844, 43, 22);
    let last = at(0);
    let wraps = 0;
    for (let frame = 1; frame <= 40 * 30; frame++) {
      const current = at(frame / 30);
      const dx = Math.abs(current.x - last.x);
      const dy = (current.y - last.y + 844) % 844;
      assert.ok(dy > 0 && dy < 3);
      if (current.y < last.y) {
        assert.ok(dx > 30);
        wraps++;
      } else {
        assert.ok(dx < 2);
      }
      last = current;
    }
    assert.ok(wraps >= 1);
  }
});
