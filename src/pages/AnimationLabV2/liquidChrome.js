// Liquid Chrome. Built on the three.js MarchingCubes object and the "webgl_marchingcubes" example (MIT):
// https://github.com/mrdoob/three.js/blob/r187/examples/webgl_marchingcubes.html
// https://github.com/mrdoob/three.js/blob/r187/examples/jsm/objects/MarchingCubes.js
// Kept: MarchingCubes metaballs with addBall/addPlaneY, the strength and subtract field, a reflective material.
// Changes: a scripted one-shot drop, splash and rising droplet instead of orbiting blobs, the procedural
// procedural RoomEnvironment (three.js addon, MIT) for reflections instead of the example's cube map,
// an acid-tinted metal and portfolio lighting.
import {
  ACESFilmicToneMapping, Color, DirectionalLight, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, WebGLRenderer,
} from 'three';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const clamp = value => Math.min(1, Math.max(0, value));
const smooth = value => value * value * (3 - 2 * value);
const window01 = (t, from, to) => clamp((t - from) / (to - from));

// Drops: [start, landing, x, z]. Times are 0..1 of the scene; space is the 0..1 marching cube.
// A metaball's visible radius is sqrt(strength / (isolation + subtract)) = sqrt(strength / 92).
const drops = [
  [0.0, 0.15, 0.5, 0.5],
  [0.1, 0.25, 0.47, 0.52],
  [0.19, 0.34, 0.53, 0.49],
];
const POOL_Y = 0.4;
const SKY_Y = 0.98;
const lens = [[0, 0]];
for (let k = 0; k < 6; k++) lens.push([Math.cos(k * Math.PI / 3) * 0.055, Math.sin(k * Math.PI / 3) * 0.055]);

function field(effect, t) {
  effect.reset();

  // The pool: a hex-packed lens of metaballs that swells as each drop lands.
  const landed = drops.reduce((sum, [, land]) => sum + smooth(window01(t, land, land + 0.14)), 0);
  const spread = 0.9 + 0.14 * landed;
  const strength = 0.07 + 0.016 * landed;
  lens.forEach(([x, z], k) => effect.addBall(0.5 + x * spread, POOL_Y, 0.5 + z * spread, strength * (k === 0 ? 2.2 : 1), 12));

  for (const [start, land, x, z] of drops) {
    if (t < start) continue;
    if (t < land) {
      const fall = window01(t, start, land);
      effect.addBall(x, SKY_Y - (SKY_Y - POOL_Y) * fall * fall, z, 0.07, 12);
      continue;
    }
    // Impact: a crown of beads rises around the hit and sinks back.
    const crown = window01(t, land, land + 0.24);
    const ring = 0.06 + 0.1 * smooth(crown);
    const lift = 0.06 * Math.sin(Math.min(1, crown * 1.5) * Math.PI) * (1 - crown * 0.6);
    for (let k = 0; k < 9; k++) {
      const angle = k / 9 * Math.PI * 2 + start * 11;
      effect.addBall(x + Math.cos(angle) * ring, POOL_Y + 0.025 + lift, z + Math.sin(angle) * ring, 0.045 * (1 - crown), 12);
    }
  }

  // The rebound: a jet rises from the centre and lets go of a droplet that stops at its peak.
  const jet = window01(t, 0.38, 0.8);
  if (jet > 0) {
    const rise = Math.sin(smooth(jet) * Math.PI * 0.62);
    effect.addBall(0.5, POOL_Y + 0.04 + 0.11 * rise, 0.5, 0.04 * rise, 12);
    effect.addBall(0.5, POOL_Y + 0.03 + 0.05 * rise, 0.5, 0.06 * rise, 12);
  }
  const droplet = window01(t, 0.58, 1);
  if (droplet > 0) {
    const arc = 1 - (1 - droplet) * (1 - droplet);
    effect.addBall(0.5, POOL_Y + 0.16 + 0.06 * arc, 0.5, 0.016 + 0.075 * smooth(window01(droplet, 0, 0.35)), 12);
  }
  effect.update();
}

export function createLiquidChrome(canvas) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03).texture;
  room.dispose();
  scene.environment = environment;

  const camera = new PerspectiveCamera(28, 1.5, 0.1, 40);
  camera.position.set(0, 1.3, 5.7);
  camera.lookAt(0, -0.02, 0);

  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-2, 4, 3);
  const rim = new DirectionalLight(0xdeed9c, 3.2);
  rim.position.set(2.5, 1.2, -3);
  scene.add(key, rim);

  const material = new MeshStandardMaterial({ color: new Color(0xdbe8a6), metalness: 1, roughness: 0.05, envMapIntensity: 1 });
  const compact = canvas.clientWidth < 560;
  const effect = new MarchingCubes(compact ? 70 : 84, material, false, false, 200000);
  effect.position.set(0, 0, 0);
  effect.scale.set(4, 4, 4);
  effect.isolation = 80;
  scene.add(effect);

  let time = 0;
  return {
    advance(progress) {
      time = Math.max(time, progress);
    },
    render() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      field(effect, time);
      renderer.render(scene, camera);
    },
    dispose() {
      effect.geometry.dispose();
      material.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
