// Fixed lanes and starting heights keep the first frame composed, including
// the still version for visitors who prefer reduced motion. Paths use a 24px grid.
const icons = [
  [5, 23, 'M2 4H22V20H2ZM2 17 9 10 14 15 16 13 22 19M19 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z'],
  [11, 67, 'M3 8V4H21V8M12 4V20M8 20H16'],
  [22, 38, 'M9 10H6a3 3 0 1 1 3-3v10a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V7a3 3 0 1 1 3 3Z'],
  [29, 14, 'M12 1 22 6V18L12 23 2 18V6ZM2 6 12 11 22 6M12 11V23'],
  [4, 56, 'M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17'],
  [24, 78, 'M4 3H20V17H4ZM2 17H22V20H2Z'],
  [16, 87, 'M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0ZM4 6V18a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0'],
  [7, 81, 'M3 6H21M3 12H21M3 18H21M7 4V8M16 10V14M10 16V20'],
  [18, 53, 'M6 3 21 12 6 21Z'],
  [69, 16, 'M7 2V17H22M2 7H17V22'],
  [94, 20, 'M12 2A10 10 0 1 0 12 22C16 22 10 15 17 15S23 2 12 2ZM6 12h1m1-5h1m4-1h1m3 4h1'],
  [85, 35, 'M4 2h5v5H4ZM15 2h5v5h-5ZM4 17h5v5H4ZM15 17h5v5h-5ZM6 7v10M18 7v10M9 4h6M9 20h6'],
  [96, 65, 'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z'],
  [79, 58, 'M8 2C2 2 9 12 2 12 9 12 2 22 8 22M16 2C22 2 15 12 22 12 15 12 22 22 16 22'],
  [89, 80, 'M3 18 15 6 18 9 6 21ZM12 9 15 12M5 4V10M2 7H8M19 15V21M16 18H22M19 1V5M17 3H21'],
  [97, 39, 'M2 12A10 10 0 1 1 22 12 10 10 0 1 1 2 12ZM6 4 11 13M16 3 11 12M22 11H12M18 20 13 11M8 21 13 12M2 13H12'],
  [73, 82, 'M7 2H17V22H7ZM11 19H13'],
  [93, 54, 'M2 3H22V21H2ZM2 8H22M5 5.5H6M7 12 10 15 7 18M12 18H17'],
];

const colors = ['#c97cff', '#a28bff', '#58baff', '#de75ff'];
const clamp = value => Math.max(0, Math.min(1, value));

// Paint each neon outline and its halo once, not on every frame.
function glow(color, path) {
  const sprite = document.createElement('canvas');
  sprite.width = path ? 144 : 64;
  sprite.height = path ? 144 : 384;
  const ctx = sprite.getContext('2d');
  ctx.shadowColor = color;
  if (path) {
    ctx.translate(36, 36);
    ctx.scale(3, 3);
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.lineWidth = 1.22;
    ctx.strokeStyle = color;
    const shape = new Path2D(path);
    ctx.shadowBlur = 21;
    ctx.stroke(shape);
    ctx.shadowBlur = 5;
    ctx.strokeStyle = '#ffffffaf';
    ctx.stroke(shape);
  } else {
    ctx.translate(32, 352);
    const tail = ctx.createLinearGradient(0, -352, 0, 0);
    tail.addColorStop(0, color + '00');
    tail.addColorStop(.78, color + '85');
    tail.addColorStop(.94, color);
    tail.addColorStop(1, '#fff');
    ctx.fillStyle = tail;
    ctx.shadowBlur = 12;
    ctx.fillRect(-1, -352, 2, 352);
    ctx.shadowBlur = 9;
    ctx.fillRect(-1, -158, 2, 158);
    // Keep the entire halo inside its sprite, even around the bright tip.
    ctx.shadowBlur = 0;
    ctx.scale(1, 3);
    const halo = ctx.createRadialGradient(0, -13, 0, 0, -13, 22);
    halo.addColorStop(0, color);
    halo.addColorStop(.21, color + '64');
    halo.addColorStop(1, color + '00');
    ctx.fillStyle = halo;
    ctx.fillRect(-22, -35, 44, 44);
    ctx.scale(1, 1 / 3);
    ctx.fillStyle = 'white';
    ctx.shadowBlur = 6;
    ctx.fillRect(-2.6, -4, 5.2, 8);
  }
  return sprite;
}

export function animateSky(sky) {
  const canvas = sky.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const hero = sky.parentElement;
  const copy = hero.querySelector('.folio-hero__copy');
  const tools = Array.from(sky.querySelectorAll('img'), img => ({ img }));
  const streaks = ctx && colors.map(color => glow(color));
  const drops = icons.map(([x, y, path], i) => ({
    x: x / 100, phase: y / 100, image: ctx && glow(colors[i % colors.length], path),
  }));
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
    const below = (y - introBottom - size) / 75;
    const above = (introTop - y) / 65;
    const outsideCopy = Math.max(above, below, (edge - (compact ? .445 : .275)) * 20);
    const horizon = clamp((y / height - .06) * 12) * clamp((.91 - y / height) * 10);
    let alpha = horizon * clamp(outsideCopy);
    if (size && alpha) {
      for (const tool of tools) {
        const distance = Math.hypot(tool.x - x, tool.y - y);
        alpha *= clamp((distance - tool.size * .44 - size * .5) / 26);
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
      const x = width * drop.x + 5 * Math.sin(time + i) + pointerX * 9;
      const y = height * ((drop.phase + time * (.026 + i % 4 * .006)) % 1);
      const size = Math.min(46, Math.max(19, width * .027)) * (.78 + (i * 3 % 5) * .09);
      const alpha = visibility(x, y, size);
      if (!alpha) continue;
      ctx.globalAlpha = alpha * .65;
      trail(streaks[i % 4], x, y - size * .58, 23, size * 4.2);
      ctx.globalAlpha = alpha * .95;
      ctx.drawImage(drop.image, x - size, y - size, size * 2, size * 2);
    }
  }

  function resize() {
    width = sky.offsetWidth;
    height = sky.offsetHeight;
    compact = width <= 740;
    introTop = copy.offsetTop - sky.offsetTop;
    introBottom = introTop + copy.offsetHeight;
    for (const tool of tools) {
      tool.left = tool.img.offsetLeft;
      tool.top = tool.img.offsetTop;
      tool.size = tool.img.offsetWidth;
    }
    // Cap the backing store on high-density and ultrawide displays.
    const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(3200000 / (width * height)));
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx?.scale(ratio, ratio);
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

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    playback();
  });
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
