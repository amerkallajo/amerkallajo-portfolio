import { iconSets } from './rainIcons.js';
import { clamp, fitCanvas, sprite } from './rainSprites.js';

// Speed is in CSS pixels per second. Technical sections fall in straighter
// columns, while the illustrated and personal sections drift further sideways.
const themes = {
  work:     { colors: ['#8aa5ff', '#64e6f4'], speed: 43, sway: .38, light: .74 },
  demos:    { colors: ['#c779ff', '#ff94cf'], speed: 62, sway: .86, light: .79 },
  software: { colors: ['#51ebda', '#65adff'], speed: 53, sway: .08, light: .69 },
  design:   { colors: ['#ff96c3', '#ffbc80'], speed: 38, sway: .78, light: .85 },
  index:    { colors: ['#86aeff', '#a88eff'], speed: 35, sway: .12, light: .59 },
  services: { colors: ['#8d8aff', '#6eeeff'], speed: 48, sway: .48, light: .8 },
  about:    { colors: ['#ffac88', '#d080ff'], speed: 29, sway: .92, light: .67 },
  api:      { colors: ['#4bf0c4', '#91baff'], speed: 57, sway: .04, light: .69 },
  contact:  { colors: ['#e18bff', '#9c90ff'], speed: 45, sway: .72, light: .9 },
};

function makeLanes(width, height, margin) {
  const lanes = [];
  const compact = width <= 740;
  function add(center, drift, distance, opacity, size) {
    const n = lanes.length;
    const rows = Math.max(2, Math.ceil(height / distance));
    lanes.push({
      center, drift, rows, opacity, size, spacing: height / rows,
      phase: (n * .618 + .27) % 1, pace: .75 + (n * 7 % 6) * .1,
    });
  }
  // Strongest in the empty margins. The inner layer falls behind the opaque
  // project art, with a much lower contrast where text and controls live.
  const scale = Math.min(42, margin * (compact ? .74 : .55), width * .025 + 10);
  for (const edge of [0, width]) {
    const sign = edge ? -1 : 1;
    const inset = Math.min(140, margin * (compact ? .5 : .62));
    add(edge + sign * inset, inset * .18, compact ? 99 : 113, 1, scale);
    if (!compact) add(edge + sign * inset * .3, inset * .08, 158, .45, scale * .58);
  }
  const columns = Math.max(4, Math.min(16, Math.floor(width / 92)));
  for (let i = 0; i < columns; i++) {
    const x = margin + (i + .5) * (width - 2 * margin) / columns;
    add(x, compact ? 10 : 24, 136 + (i % 3) * 28, .145, compact ? 21 : 33);
  }
  return lanes;
}

function drawBand(ctx, band, lanes, time, width) {
  const { top, bottom, name } = band;
  const { colors, speed, sway, light } = themes[name];
  const icons = iconSets[name];
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, width, bottom - top);
  ctx.clip();
  for (const [i, lane] of lanes.entries()) {
    const offset = time * speed * lane.pace / lane.spacing + lane.phase;
    for (let row = Math.floor(top / lane.spacing); row < Math.ceil(bottom / lane.spacing); row++) {
      const y = (row + offset % 1) * lane.spacing;
      if (y < top || y >= bottom) continue;
      // Track the same glyph until it has fallen off the screen.
      const id = i * 5 + row - Math.floor(offset);
      const phase = id * 2.4 + time * .85;
      const x = lane.center + lane.drift * Math.sin(phase) * sway;
      const size = lane.size * (.8 + .17 * Math.cos(id * 1.7));
      const alpha = light * lane.opacity * clamp(Math.min(y - top, bottom - y) / 48);
      const color = colors[Math.abs(id) % colors.length];
      const icon = icons[((id % icons.length) + icons.length) % icons.length];
      const tail = Math.min(size * 3.2, y - top);
      ctx.globalAlpha = alpha * .57;
      ctx.drawImage(sprite(color), x - 10, y - size * .5 - tail, 20, tail * 1.09);
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite(color, icon), x - size, y - size, size * 2, size * 2);
    }
  }
  ctx.restore();
}

export function animateSections(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { pause() {}, dispose() {} };
  const root = canvas.parentElement;
  const sections = [...root.querySelectorAll('[data-rain]')];
  const header = root.querySelector('.folio-header__inner');
  let width, height, lanes, frame, last;
  let time = 0, paused = true, dirty = true;
  let bands = [];

  // Read section positions on layout or scroll only. A single viewport-sized
  // surface can show two palettes at a boundary, even with the index expanded.
  function measure() {
    dirty = false;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      fitCanvas(canvas, ctx, width, height);
      lanes = makeLanes(width, height, (width - header.offsetWidth) / 2);
    }
    bands = [];
    for (const section of sections) {
      const box = section.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= height) continue;
      const top = Math.max(0, box.top);
      const bottom = Math.min(height, box.bottom);
      // The software feature sits inside the demos section.
      const parent = bands.at(-1);
      if (parent && top < parent.bottom) {
        const after = { ...parent, top: bottom };
        parent.bottom = top;
        if (after.top < after.bottom) bands.push(after);
      }
      bands.push({ top, bottom, name: section.dataset.rain });
    }
  }

  function tick(now) {
    frame = null;
    if (dirty || !last || now - last >= 1000 / 32) {
      if (dirty) measure();
      if (last && !paused) time += Math.min(now - last, 80) / 1000;
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const band of bands) drawBand(ctx, band, lanes, time, width);
    }
    if (!paused && bands.length) frame = requestAnimationFrame(tick);
  }
  function invalidate() {
    dirty = true;
    if (!document.hidden) frame ??= requestAnimationFrame(tick);
  }
  function playback() {
    cancelAnimationFrame(frame);
    frame = last = null;
    invalidate();
  }
  const sizing = new ResizeObserver(invalidate);
  sizing.observe(canvas);
  sizing.observe(root);
  for (const section of sections) sizing.observe(section);
  window.addEventListener('scroll', invalidate, { passive: true });
  document.addEventListener('visibilitychange', playback);
  return {
    pause(value) {
      paused = value;
      playback();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizing.disconnect();
      window.removeEventListener('scroll', invalidate);
      document.removeEventListener('visibilitychange', playback);
    },
  };
}
