import { drawFlake, scatter, snowPosition } from './snowfall.js';
import { iconSets } from './rainIcons.js';
import { clamp, fitCanvas, sprite } from './rainSprites.js';

// Keep each section's palette and tempo. Even the quieter technical
// sections have a breeze, with a little more lift in the creative sections.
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

function makeCloud(width, height, margin) {
  const compact = width <= 740;
  const scale = Math.min(42, margin * (compact ? .74 : .55), width * .025 + 10);
  const spread = Math.min(220, margin);
  const count = Math.ceil(height / (compact ? 99 : 66));
  const density = Math.max(4, Math.min(16, width / 92));

  const flakes = [];
  function add(amount, area, side, size) {
    for (const flake of scatter(amount, area, height)) {
      const i = flakes.length;
      const small = side && !compact && i % 3 === 0;
      flakes.push({
        flake, side, area, light: small ? .45 : 1,
        size: size * (small ? .58 : 1) * (.8 + .17 * Math.cos(i * 1.7)),
      });
    }
  }
  add(count, spread * .78, 1, scale);
  add(count, spread * .78, -1, scale);
  add(Math.ceil(height * density / 150), width, 0, compact ? 21 : 33);
  return { flakes, width, height, spread, compact };
}

function drawBand(ctx, band, cloud, time, height) {
  const { top, bottom, name } = band;
  const { colors, speed, sway, light } = themes[name];
  const icons = iconSets[name];
  const { flakes, width, spread, compact } = cloud;
  const wind = (compact ? 22 : 45) * (.76 + sway * .48);
  const edgeWind = Math.min(wind, spread * .36 + 6);
  const foreground = [];
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, width, bottom - top);
  ctx.clip();
  for (const [i, drop] of flakes.entries()) {
    const { flake, side, area, size } = drop;
    const position = snowPosition(flake, time, area, cloud.height, speed, side ? edgeWind : wind);
    position.y *= height / cloud.height;
    if (position.y < top || position.y >= bottom) continue;

    // Ease around the screen edge and fade to the distant layer as a
    // bright symbol drifts inward toward text and project art.
    let opacity = .145;
    if (side) {
      const inset = Math.hypot(position.x, size * .5);
      position.lean *= side * position.x / inset;
      position.x = side === 1 ? inset : width - inset;
      opacity += (drop.light - opacity) * clamp((spread - inset) / size + .3);
    }
    const alpha = light * opacity * clamp(Math.min(position.y - top, bottom - position.y) / 48);
    const color = colors[i % colors.length];
    const icon = icons[i % icons.length];
    drawFlake(ctx, sprite(color, icon), sprite(color), position, size, alpha, foreground);
  }
  ctx.restore();
}

export function animateSections(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { pause() {}, dispose() {} };
  const root = canvas.parentElement;
  const sections = [...root.querySelectorAll('[data-rain]')];
  const header = root.querySelector('.folio-header__inner');
  let width, height, cloud, frame, last;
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
      // Keep each path when a mobile browser hides its address bar.
      if (cloud?.width !== width) cloud = makeCloud(width, height, (width - header.offsetWidth) / 2);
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
      for (const band of bands) drawBand(ctx, band, cloud, time, height);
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
