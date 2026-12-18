import { rainIcons } from './rainIcons.js';

const sprites = new Map();
export function sprite(color, name) {
  const key = color + (name || '');
  if (!sprites.has(key)) sprites.set(key, glow(color, rainIcons[name]));
  return sprites.get(key);
}

export function fitCanvas(canvas, ctx, width, height) {
  // Cap the backing store on high-density and ultrawide displays.
  const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(3200000 / (width * height)));
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx?.scale(ratio, ratio);
}

export const clamp = value => Math.max(0, Math.min(1, value));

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
    ctx.lineWidth = 1.42;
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
