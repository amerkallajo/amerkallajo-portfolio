import { iconSets } from './rainIcons.js';
import { clamp, fitCanvas, sprite } from './rainSprites.js';

const colors = ['#c97cff', '#a28bff', '#58baff', '#de75ff'];

// Stagger the lanes, keeping the icons within a lane equally spaced. This
// gives the still frame a deliberate layout and avoids bunching over time.
function makeDrops(compact) {
  const lanes = compact
    ? [.031, .145, .284, .425, .575, .716, .855, .969]
    : [.026, .073, .12, .17, .218, .277, .34, .42, .5, .58, .66, .723, .782, .83, .88, .927, .974];
  const rows = compact ? 6 : 5;
  return lanes.flatMap((x, lane) => Array.from({ length: rows }, (_, row) => {
    const index = lane * rows + row;
    const name = iconSets.hero[(index * 13 + lane * 2) % iconSets.hero.length];
    const color = colors[(lane + row * 3) % colors.length];
    return {
      x, phase: (row + (lane * .618 + .23) % 1) / rows,
      speed: .043 + .009 * (lane * 3 % 5),
      scale: .68 + .11 * ((index * 3) % 5),
      image: sprite(color, name), streak: sprite(color),
    };
  }));
}

export function animateSky(sky) {
  const canvas = sky.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const hero = sky.parentElement;
  const copy = hero.querySelector('.folio-hero__copy');
  const tools = Array.from(sky.querySelectorAll('img'), img => ({ img }));
  const streaks = ctx && colors.map(color => sprite(color));
  let drops;
  let width, height, introTop, introBottom, compact;
  let time = 0, last = 0, frame;
  let paused = true, visible = false;
  let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;

  function moveTools() {
    for (const [i, tool] of tools.entries()) {
      const t = time * (.75 + i * .06) + i * 2.45;
      const dx = (Math.sin(t * .7) * .043 + pointerX * .09) * tool.size;
      const dy = (Math.cos(t) * .072 + pointerY * .08) * tool.size;
      tool.x = tool.left + dx;
      tool.y = tool.top + dy;
      const roll = Math.sin(t * .83) * 5 + pointerX * 4;
      tool.img.style.transform = `translate3d(${dx}px,${dy}px,0) rotate(${roll}deg)`;
    }
  }

  // Let drops recede behind the name, controls and each foreground object.
  function visibility(x, y, size) {
    const edge = Math.abs(x / width - .5);
    const below = (y - introBottom - size) / (compact ? 32 : 60);
    const above = (introTop - y) / (compact ? 30 : 62);
    const outsideCopy = Math.max(above, below, (edge - (compact ? .436 : .275)) * (compact ? 30 : 22));
    const horizon = clamp((y / height - .06) * 12) * clamp((.91 - y / height) * 10);
    let alpha = horizon * clamp(outsideCopy);
    if (size && alpha) {
      for (const tool of tools) {
        const distance = Math.hypot(tool.x - x, tool.y - y);
        alpha *= clamp((distance - tool.size * .4 - size * .42) / (compact ? 10 : 24));
      }
    }
    return alpha;
  }

  function paint() {
    moveTools();
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const count = Math.max(40, Math.min(110, Math.round(width / 16)));
    // Distant, slower pinpoints add depth between the falling streaks.
    ctx.fillStyle = '#e6ccff';
    for (let i = 0; i < count; i++) {
      const x = width * ((i * .2917) % 1);
      const y = height * ((i * .1618 + time * .018) % 1);
      const size = i % 4 === 0 ? 2 : 1;
      ctx.globalAlpha = visibility(x, y, 0) * (.44 + .34 * Math.sin(i + time * 1.8));
      ctx.fillRect(x, y, size, size);
    }
    function trail(source, x, y, beam, length) {
      // Shorten the trail as a drop emerges from behind the text.
      if (y > introBottom && Math.abs(x / width - .5) < (compact ? .46 : .29)) {
        length = Math.min(length, y - introBottom);
      }
      ctx.drawImage(source, x - beam / 2, y - length, beam, length * 12 / 11);
    }
    for (let i = 0; i < count; i++) {
      const depth = ((i * 13) % 17) / 17;
      const x = width * ((i * .618034 + .02) % 1) + 10 * pointerX * depth;
      const y = height * ((i * .4132 + Math.sin(i * 42) * .15 + .16 + time * (.063 + depth * .126)) % 1);
      const length = height * (.08 + depth * .18);
      const beam = 12 + depth * 22;
      ctx.globalAlpha = visibility(x, y, 0) * (.25 + .72 * depth);
      trail(streaks[i % 4], x, y, beam, length);
    }
    for (const [i, drop] of drops.entries()) {
      const x = width * drop.x + (compact ? 1.4 : 5) * Math.sin(time + i) + pointerX * (compact ? 1 : 9);
      const y = height * ((drop.phase + time * drop.speed) % 1);
      const size = Math.min(44, Math.max(21, width * .026), height * .062) * drop.scale;
      const alpha = visibility(x, y, size);
      if (!alpha) continue;
      ctx.globalAlpha = alpha * .58;
      trail(drop.streak, x, y - size * .58, 22, size * 3);
      ctx.globalAlpha = alpha * (.5 + .43 * drop.scale);
      ctx.drawImage(drop.image, x - size, y - size, size * 2, size * 2);
    }
  }

  function resize() {
    width = sky.offsetWidth;
    height = sky.offsetHeight;
    if (compact !== (width <= 740)) {
      compact = width <= 740;
      if (ctx) drops = makeDrops(compact);
    }
    introTop = copy.offsetTop - sky.offsetTop;
    introBottom = introTop + copy.offsetHeight;
    for (const tool of tools) {
      tool.left = tool.img.offsetLeft;
      tool.top = tool.img.offsetTop;
      tool.size = tool.img.offsetWidth;
    }
    fitCanvas(canvas, ctx, width, height);
    paint();
  }

  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, .064) : 0;
    last = now;
    time += dt;
    pointerX += (targetX - pointerX) * dt * 7;
    pointerY += (targetY - pointerY) * dt * 7;
    paint();
    frame = requestAnimationFrame(tick);
  }
  function playback() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function point(event) {
    if (paused || event.pointerType !== 'mouse') return;
    targetX = event.clientX / width * 2 - 1;
    targetY = event.clientY / height * 2 - 1;
  }
  function reset() { targetX = targetY = 0; }

  // Hand playback to the sticky header once it covers the hero controls.
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sky.toggleAttribute('data-in-view', visible);
    playback();
  }, { rootMargin: '-100px 0px 0px' });
  const sizing = new ResizeObserver(resize);
  intersection.observe(sky);
  sizing.observe(sky);
  sizing.observe(copy);
  hero.addEventListener('pointermove', point);
  hero.addEventListener('pointerleave', reset);
  document.addEventListener('visibilitychange', playback);
  return {
    pause(value) {
      paused = value;
      playback();
    },
    dispose() {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      sizing.disconnect();
      hero.removeEventListener('pointermove', point);
      hero.removeEventListener('pointerleave', reset);
      document.removeEventListener('visibilitychange', playback);
    },
  };
}
