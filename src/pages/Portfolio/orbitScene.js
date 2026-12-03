const TAU = Math.PI * 2;
const RING_SEGMENTS = 68;
const TUBE_SEGMENTS = 10;

const rings = [
  { radius: 0.73, tube: 0.052, tilt: 0.94, angle: -0.25, drift: 0.29, orbit: 0.83, color: [162, 202, 166] },
  { radius: 1.01, tube: 0.043, tilt: 0.78, angle: 1.17, drift: -0.32, orbit: -0.71, color: [213, 230, 150] },
  { radius: 1.25, tube: 0.031, tilt: 1.15, angle: -0.91, drift: 0.23, orbit: 0.58, color: [122, 172, 151] },
];

function ringMesh({ radius, tube }) {
  return Array.from({ length: RING_SEGMENTS }, (_, i) => {
    const angle = TAU * i / RING_SEGMENTS;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    return Array.from({ length: TUBE_SEGMENTS }, (_, j) => {
      const ridge = TAU * j / TUBE_SEGMENTS;
      const edge = Math.cos(ridge);
      const distance = radius + tube * edge;
      return {
        point: [distance * cos, distance * sin, tube * Math.sin(ridge)],
        normal: [edge * cos, edge * sin, Math.sin(ridge)],
      };
    });
  });
}

const meshes = rings.map(ringMesh);

function orient(tilt, angle, yaw) {
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);

  return ([x, y, z]) => {
    const a = x * cy + z * sy;
    const b = y * ct + (x * sy - z * cy) * st;
    return [a * ca - b * sa, a * sa + b * ca, y * st + (z * cy - x * sy) * ct];
  };
}

function fillMetal(context, points, normal, color, seam) {
  const [nx, ny, nz] = normal;
  const light = Math.max(0, -nx * 0.42 - ny * 0.6 + nz * 0.68);
  const reflection = Math.max(0, -nx * 0.26 - ny * 0.36 + nz * 0.89) ** 15;
  const diffuse = (0.25 + 0.72 * light) * (seam ? 0.84 : 1);
  const tone = color.map((channel) => Math.round(channel * diffuse + 79 * reflection));

  context.beginPath();
  const [start, ...edges] = points;
  context.moveTo(start[0], start[1]);
  for (const [x, y] of edges) context.lineTo(x, y);
  context.closePath();
  context.fillStyle = context.strokeStyle = `rgb(${tone.join(',')})`;
  context.fill();
  context.stroke();
}

function drawSphere(context, x, y, radius, core) {
  const halo = context.createRadialGradient(x, y, radius * 0.2, x, y, radius * 2.4);
  halo.addColorStop(0, core ? '#dcec874a' : '#f0f8ab99');
  halo.addColorStop(1, '#e8f3a200');
  context.fillStyle = halo;
  context.fillRect(x - radius * 2.4, y - radius * 2.4, radius * 4.8, radius * 4.8);

  const surface = context.createRadialGradient(x - radius * 0.47, y - radius * 0.55, 0, x, y, radius);
  surface.addColorStop(0, '#fffce1');
  surface.addColorStop(0.31, core ? '#e5f49c' : '#f6f7bb');
  surface.addColorStop(0.68, core ? '#91aa67' : '#d2ec94');
  surface.addColorStop(1, core ? '#304b36' : '#69965e');
  context.fillStyle = surface;
  context.beginPath();
  context.arc(x, y, radius, 0, TAU);
  context.fill();
}

export function drawOrbit(context, width, height, time) {
  const scale = Math.min(width, height * 1.24) * 0.285;
  const centerX = width * 0.5;
  const centerY = height * 0.5;
  const project = ([x, y, z]) => {
    const perspective = 4.8 / (4.8 - z);
    return [centerX + x * scale * perspective * 1.16, centerY + y * scale * perspective, z];
  };
  const layers = [{ z: 0, sphere: [centerX, centerY, scale * 0.29], core: true }];

  rings.forEach(({ radius, tilt, angle, drift, orbit, color }, ringIndex) => {
    const offset = ringIndex * 1.78;
    const rotate = orient(
      tilt + 0.24 * Math.sin(time * 0.49 + offset),
      angle + time * drift,
      0.36 * Math.cos(time * 0.44 + offset),
    );
    const mesh = meshes[ringIndex];
    const screen = mesh.map((segment) => segment.map(({ point }) => project(rotate(point))));

    for (let i = 0; i < RING_SEGMENTS; i++) {
      const next = (i + 1) % RING_SEGMENTS;

      for (let j = 0; j < TUBE_SEGMENTS; j++) {
        const edge = (j + 1) % TUBE_SEGMENTS;
        const normal = rotate(mesh[i][j].normal);
        if (normal[2] < -0.32) continue;

        const points = [screen[i][j], screen[next][j], screen[next][edge], screen[i][edge]];
        layers.push({ z: (points[0][2] + points[2][2]) * 0.5, points, normal, color, seam: i % 8 === 0 });
      }
    }

    const phase = time * orbit + offset + 0.3;
    const [x, y, z] = project(rotate([radius * Math.cos(phase), radius * Math.sin(phase), 0]));
    layers.push({ z: z + 0.09, sphere: [x, y, scale * (0.044 + z * 0.011)] });
  });

  context.clearRect(0, 0, width, height);
  context.lineJoin = 'round';
  context.lineWidth = 0.65;
  // Draw the far side first so rings and satellites can pass behind the core.
  layers.sort((first, second) => first.z - second.z);
  for (const layer of layers) {
    if (layer.sphere) drawSphere(context, ...layer.sphere, layer.core);
    else fillMetal(context, layer.points, layer.normal, layer.color, layer.seam);
  }
}
