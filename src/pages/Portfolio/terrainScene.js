const extentX = 1.57;
const extentZ = 1.04;
const columns = 32;
const rows = 24;
const base = -.19;
const pin = '#e0ffab';

function elevation(x, z) {
  const peak = (cx, cz, sx, sz, h) => h * Math.exp(-((x - cx) ** 2 / sx + (z - cz) ** 2 / sz));
  return .09 + peak(-.47, -.25, .46, .22, .82) + peak(.64, -.38, .31, .29, .57)
    + peak(.34, .52, .66, .52, .22) + .038 * Math.sin(x * 9 + z * 5) * Math.cos(z * 7);
}

const surface = Array.from({ length: rows + 1 }, (_, iz) =>
  Array.from({ length: columns + 1 }, (_, ix) => {
    const x = ix / columns * 2 * extentX - extentX;
    const z = iz / rows * 2 * extentZ - extentZ;
    const y = elevation(x, z);
    return { x, y, z, light: Math.max(0, Math.min(1, .52 + 6 * (y - elevation(x - .025, z + .018)))) };
  }),
);
const route = Array.from({ length: 101 }, (_, index) => {
  const t = index / 100;
  const x = -1.32 + t * 2.64;
  const z = .72 - t * 1.30 + .18 * Math.sin(t * Math.PI * 4 - .3);
  return { x, y: elevation(x, z) + .025, z };
});

function trace(ctx, points, closed = false) {
  ctx.beginPath();
  points.forEach(({ x, y }, i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  if (closed) ctx.closePath();
}

function district(ctx, point, glowing) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, glowing ? 4.1 : 2.8, 0, Math.PI * 2);
  ctx.strokeStyle = pin;
  ctx.lineWidth = 1.2;
  ctx.fillStyle = glowing ? pin : '#14231d';
  ctx.fill();
  ctx.stroke();
}

export function drawTerrain(ctx, width, height, { progress = 1, horizontal = 0, vertical = 0 } = {}) {
  ctx.clearRect(0, 0, width, height);
  const yaw = -.53 + (1 - progress) * -.23 + horizontal * .19;
  const pitch = .61 + (1 - progress) * -.16 + vertical * .10;
  const cosYaw = Math.cos(yaw), sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch), sinPitch = Math.sin(pitch);
  const scale = Math.min(width * .215, height * .35);
  function project({ x, y, z }) {
    const rotatedX = x * cosYaw - z * sinYaw;
    const rotatedZ = x * sinYaw + z * cosYaw;
    const depth = rotatedZ * cosPitch + y * sinPitch;
    const lens = 6 / (6 - depth);
    return { x: width * .50 + rotatedX * scale * lens, y: height * .46 + (rotatedZ * sinPitch - y * cosPitch) * scale * lens, depth };
  }

  const mesh = surface.map(row => row.map(project));
  const front = surface[rows];
  const side = surface.map(row => row[0]);
  const perimeter = [{ x: -extentX, z: -extentZ }, { x: extentX, z: -extentZ }, { x: extentX, z: extentZ }, { x: -extentX, z: extentZ }];
  trace(ctx, perimeter.map(({ x, z }) => project({ x, z, y: base - .04 })), true);
  ctx.save();
  ctx.shadowColor = '#040b08';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#0c1814';
  ctx.fill();
  ctx.restore();

  for (const [edge, tint] of [[side, '#254437'], [front, '#1a3429']]) {
    const bottom = edge.map(p => project({ ...p, y: base }));
    trace(ctx, [...edge.map(project), ...bottom.toReversed()], true);
    ctx.fillStyle = tint;
    ctx.fill();
    ctx.strokeStyle = '#85be9c45';
    ctx.lineWidth = .85;
    ctx.stroke();
    for (const frac of [.29, .47, .64, .81]) {
      trace(ctx, edge.map(p => project({ ...p, y: base + (p.y - base) * frac })));
      ctx.strokeStyle = '#a5d1a42b';
      ctx.lineWidth = .6;
      ctx.stroke();
    }
  }

  const cells = [];
  for (let z = 0; z < rows; z++) {
    for (let x = 0; x < columns; x++) {
      const corners = [mesh[z][x], mesh[z][x + 1], mesh[z + 1][x + 1], mesh[z + 1][x]];
      cells.push({ corners, depth: corners[0].depth + corners[2].depth, ...surface[z][x] });
    }
  }
  cells.sort((a, b) => a.depth - b.depth);
  ctx.lineJoin = 'round';
  for (const { corners, y, light } of cells) {
    trace(ctx, corners, true);
    const l = 16 + y * 24 + light * 13;
    ctx.fillStyle = `hsl(${155 - y * 25} 32% ${l}%)`;
    ctx.fill();
    ctx.lineWidth = .57;
    ctx.strokeStyle = `rgb(179 235 167 / ${.14 + y * .21})`;
    ctx.stroke();
  }

  const count = Math.max(2, Math.floor(progress * (route.length - 1)) + 1);
  const points = route.slice(0, count).map(project);
  ctx.save();
  ctx.lineCap = 'round';
  trace(ctx, points);
  ctx.strokeStyle = '#091710';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.shadowBlur = 13;
  ctx.shadowColor = '#baf77b';
  ctx.strokeStyle = pin;
  ctx.lineWidth = 1.7;
  ctx.stroke();
  district(ctx, points[0], false);
  district(ctx, points.at(-1), true);
  ctx.restore();
}
