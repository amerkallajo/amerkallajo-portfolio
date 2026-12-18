// Pick a loose starting cloud. Only the initial scatter needs randomness, so
// drawing the same instant again (pause, scroll, resize) never adds jitter.
export function scatter(count, width, height, random = Math.random) {
  const flakes = [];
  const gap = .5 * Math.sqrt(width * height / count);
  for (let i = 0; i < count; i++) {
    let x, y;
    for (let attempt = 0; attempt < 10; attempt++) {
      x = random();
      y = random();
      if (flakes.every(f => Math.hypot((x - f.x) * width, (y - f.y) * height) > gap)) break;
    }
    flakes.push({
      x, y, step: .19 + random() * .62,
      pace: .56 + random() * .72, reach: .5 + random() * .65,
      slow: .43 + random() * .38, fast: 1.1 + random() * .8,
      phase: random() * 2 * Math.PI, flutter: random() * 2 * Math.PI,
    });
  }
  return flakes;
}

// A long glide and a shorter flutter with independent periods. Vertical
// velocity stays positive. A new horizontal origin takes effect only at wrap.
export function snowPosition(flake, time, width, height, speed, wind) {
  const { x, y, step, pace, reach, slow, fast, phase, flutter } = flake;
  const glide = time * slow + phase;
  const ripple = time * fast + flutter;
  const distance = y + speed * pace * (time + .1 * (Math.sin(ripple) - Math.sin(flutter))) / height;
  const drift = wind * reach * (Math.sin(glide) + .21 * Math.sin(ripple));
  const vx = wind * reach * (slow * Math.cos(glide) + .21 * fast * Math.cos(ripple));
  return {
    x: ((x + Math.floor(distance) * step) % 1) * width + drift,
    y: (distance % 1) * height,
    lean: Math.atan2(vx, speed * pace) * .6,
  };
}

// Soften the more distant icon when two paths cross, without steering
// either one back into line. Only bright icons need to cast a shadow.
export function drawFlake(ctx, image, streak, position, size, alpha, foreground) {
  const { x, y, lean } = position;
  for (const other of foreground) {
    const radius = (size + other.size) * .75;
    const distance = (x - other.x) ** 2 + (y - other.y) ** 2;
    if (distance < radius ** 2) alpha *= 1 - other.alpha * (1 - distance / radius ** 2);
  }
  if (alpha > .15) foreground.push({ x, y, size, alpha });

  // Angle the glint into the breeze while keeping the symbol upright.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-lean);
  ctx.globalAlpha = alpha * .57;
  ctx.drawImage(streak, -10, -size * 1.95, 20, size * 1.55);
  ctx.restore();
  ctx.globalAlpha = alpha;
  ctx.drawImage(image, x - size, y - size, size * 2, size * 2);
}
