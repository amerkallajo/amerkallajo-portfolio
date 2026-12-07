import { clamp, ease, phase } from '../../scenes/useReveal.js';

export const trace = [
  [82, 323], [154, 323], [218, 257], [268, 257], [322, 158],
  [374, 299], [433, 211], [491, 211], [551, 148], [638, 148],
];

function alongTrace(position) {
  const order = position * (trace.length - 1);
  const index = Math.min(Math.floor(order), trace.length - 2);
  const [x, y] = trace[index];
  const [nextX, nextY] = trace[index + 1];
  return [x + (nextX - x) * (order - index), y + (nextY - y) * (order - index)];
}

const mistColors = ['#c5e78d', '#89c8a9', '#639982', '#4e7169'];
const noise = (index, salt) => {
  const spread = Math.sin(index * 78.17 + salt * 13.1) * 43758.5453;
  return spread - Math.floor(spread);
};

const particles = Array.from({ length: 980 }, (_, index) => {
  const order = noise(index, 1);
  const [x, y] = alongTrace(order);
  const width = (noise(index, 2) - .5) * (21 + noise(index, 3) ** 2 * 145);
  return {
    order, x: x + (noise(index, 4) - .5) * 13, y: y + width,
    fromX: 34 + noise(index, 5) * 652,
    fromY: 83 + noise(index, 6) * 306,
    curl: (noise(index, 7) - .5) * 117,
    size: 1 + noise(index, 8) ** 3 * 2.4,
    tone: Math.floor(noise(index, 9) * mistColors.length),
    alpha: .28 + noise(index, 10) * .64,
  };
});

function tracePath(ctx, progress, offset = 0) {
  ctx.beginPath();
  ctx.moveTo(trace[0][0], trace[0][1] + offset);
  const stop = progress * (trace.length - 1);
  for (let index = 1; index <= stop; index++) {
    ctx.lineTo(trace[index][0], trace[index][1] + offset);
  }
  const [x, y] = alongTrace(progress);
  ctx.lineTo(x, y + offset);
}

export function drawSignalTrace(ctx, progress) {
  const halo = ctx.createRadialGradient(360, 240, 14, 360, 240, 330);
  halo.addColorStop(0, '#173f34b0');
  halo.addColorStop(1, '#173f3400');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 720, 480);

  ctx.fillStyle = '#779c8862';
  for (let x = 56; x <= 664; x += 16) {
    for (let y = 64; y <= 416; y += 16) ctx.fillRect(x, y, 1.3, 1.3);
  }

  ctx.strokeStyle = '#7baa8970';
  ctx.lineWidth = 1;
  ctx.strokeRect(56, 64, 608, 352);
  for (const offset of [-75, 76]) {
    tracePath(ctx, 1, offset);
    ctx.strokeStyle = '#7ebba143';
    ctx.stroke();
  }

  for (const particle of particles) {
    const gather = ease(clamp((progress - particle.order * .32) / .56));
    const drift = Math.sin(gather * Math.PI) * particle.curl;
    const x = particle.fromX + (particle.x - particle.fromX) * gather + drift * .31;
    const y = particle.fromY + (particle.y - particle.fromY) * gather + drift;
    ctx.globalAlpha = particle.alpha * (.47 + .53 * gather);
    ctx.fillStyle = mistColors[particle.tone];
    ctx.fillRect(x, y, particle.size, particle.size);
  }
  ctx.globalAlpha = 1;

  const revealed = phase(progress, .36, .94);
  if (revealed === 0) return;
  tracePath(ctx, revealed);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#9bce872c';
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.strokeStyle = '#e6f7a9';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  trace.slice(0, Math.floor(revealed * (trace.length - 1)) + 1).forEach(([x, y], index) => {
    const endpoint = index === 0 || index === trace.length - 1;
    ctx.fillStyle = endpoint ? '#e6f7a9' : '#acdaa1';
    ctx.beginPath();
    ctx.arc(x, y, endpoint ? 5 : 2.9, 0, Math.PI * 2);
    ctx.fill();
    if (endpoint) {
      ctx.strokeStyle = '#d1eea285';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 11, y - 11, 22, 22);
    }
  });

  if (revealed < 1) {
    const [x, y] = alongTrace(revealed);
    const spark = ctx.createRadialGradient(x, y, 0, x, y, 33);
    spark.addColorStop(0, '#efffbadf');
    spark.addColorStop(1, '#a3e49500');
    ctx.fillStyle = spark;
    ctx.fillRect(x - 33, y - 33, 66, 66);
  }
}
