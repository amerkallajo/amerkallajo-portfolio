import { phase } from '../../scenes/useReveal.js';

const stone = ['#759880', '#3f6454', '#537b65'];
const dark = ['#61846e', '#294a3d', '#406353'];
const light = ['#e6f4a8', '#94af62', '#bdd37e'];

function camera(progress) {
  const yaw = .64 + .36 * (1 - phase(progress, 0, .86));
  const pitch = .54 + .10 * (1 - phase(progress, 0, .86));
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);

  return ([x, y, z]) => {
    const depth = x * sinYaw + z * cosYaw;
    const distance = 960 - (depth * cosPitch + y * sinPitch);
    const scale = 870 / distance;
    return [
      360 + (x * cosYaw - z * sinYaw) * scale,
      293 + (depth * sinPitch - y * cosPitch) * scale,
    ];
  };
}

function silhouette(ctx, points, fill, stroke) {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function box(ctx, project, x, y, z, width, height, depth, palette) {
  const x1 = x - width / 2;
  const x2 = x + width / 2;
  const z1 = z - depth / 2;
  const z2 = z + depth / 2;
  const top = y + height;
  const [a, b, c, d, e, f, g] = [
    [x1, top, z1], [x2, top, z1], [x2, top, z2], [x1, top, z2],
    [x1, y, z2], [x2, y, z2], [x2, y, z1],
  ].map(project);
  const rim = palette === light ? '#edffbd70' : '#cde4b650';

  silhouette(ctx, [b, g, f, c], palette[1], rim);
  silhouette(ctx, [d, c, f, e], palette[2], rim);
  const gradient = ctx.createLinearGradient(a[0], a[1] - 8, c[0] + 1, c[1] + 8);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(1, palette[2]);
  silhouette(ctx, [a, b, c, d], gradient, rim);

  if (palette === stone) {
    const edge = (from, to, t) => [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
    for (let t = .16; t < .92; t += .12) {
      silhouette(ctx, [edge(d, e, t), edge(c, f, t)], null, '#bbd4b419');
    }
  }
}

function floor(ctx, project) {
  const haze = ctx.createRadialGradient(350, 294, 22, 350, 294, 306);
  haze.addColorStop(0, '#38574596');
  haze.addColorStop(1, '#1a302500');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, 720, 480);

  const guide = (points, color) => silhouette(ctx, points.map(project), null, color);
  for (let step = -220; step <= 220; step += 44) {
    guide([[step, 0, -176], [step, 0, 176]], '#90b89c30');
  }
  for (let step = -176; step <= 176; step += 44) {
    guide([[-220, 0, step], [220, 0, step]], '#90b89c30');
  }
  guide([[-220, 0, -176], [220, 0, -176], [220, 0, 176], [-220, 0, 176], [-220, 0, -176]], '#90b89c48');
}

function castShadow(ctx, project, x, z, width, depth, elevation, floorHeight) {
  const footprint = (dx, dz) => [
    [x - width / 2 + dx, floorHeight, z - depth / 2 + dz],
    [x + width / 2 + dx, floorHeight, z - depth / 2 + dz],
    [x + width / 2 + dx, floorHeight, z + depth / 2 + dz],
    [x - width / 2 + dx, floorHeight, z + depth / 2 + dz],
  ].map(project);

  for (let step = 5; step > 0; step--) {
    const reach = elevation * (.17 + step * .09);
    silhouette(ctx, footprint(reach, reach * .48), '#06120f32');
  }
}

export function drawLightwell(ctx, progress) {
  const project = camera(progress);
  const base = phase(progress, 0, .30);
  const near = phase(progress, .10, .45);
  const far = phase(progress, .19, .54);
  const cap = phase(progress, .32, .68);
  const signal = phase(progress, .56, .94);

  ctx.lineWidth = 1;
  floor(ctx, project);
  castShadow(ctx, project, 9, 18, 361, 214, 80 * base, 0);
  box(ctx, project, 0, -21 + base * 21, 0, 368, 18, 226, dark);
  box(ctx, project, 0, -21 + base * 21 + 18, 0, 345, 10, 203, stone);

  const left = -104 - 43 * (1 - near);
  const right = 104 + 48 * (1 - far);
  const crown = 174 + 43 * (1 - cap);
  castShadow(ctx, project, left, -18, 77, 89, 80, 29);
  castShadow(ctx, project, right, -18, 72, 89, 65, 29);
  box(ctx, project, left, 28 + 22 * (1 - near), -18, 78, 146 * (.54 + .46 * near), 92, stone);

  if (signal > 0) {
    ctx.globalAlpha = signal;
    const pool = [[-36, 29, 59], [44, 29, 59], [56, 29, 106], [-25, 29, 106]].map(project);
    silhouette(ctx, pool, '#cfef8955', '#e3fbb370');
    box(ctx, project, -13 + 19 * signal, 37 + 17 * signal, 43, 61, 58, 60, light);
    ctx.globalAlpha = 1;
  }

  box(ctx, project, right, 28 + 18 * (1 - far), -18, 72, 146 * (.42 + .58 * far), 92, stone);
  box(ctx, project, -25 * (1 - cap), crown, -18, 286, 33, 99, stone);
  box(ctx, project, -28, crown + 33, -18, 230, 15, 99, dark);

  if (signal > 0) {
    ctx.globalAlpha = signal;
    silhouette(ctx, [[-63, 165, 28], [64, 165, 28], [56, 29, 106], [-25, 29, 106]].map(project), '#dcf99a13');
    silhouette(ctx, [[-63, 164, 29], [63, 164, 29]].map(project), null, '#ecffc0df');
    ctx.globalAlpha = 1;
  }
}
