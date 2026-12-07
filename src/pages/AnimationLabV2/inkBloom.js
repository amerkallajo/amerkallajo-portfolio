// Ink Bloom. The solver, splat, bloom and display shaders come from
// WebGL Fluid Simulation by Pavel Dobryakov (MIT), pinned at a2d2929:
// https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/a2d292931f19d9b3b9f564e23e6c32729d2121c3/script.js
// Changes: scripted deterministic jets instead of pointer input, fixed time step,
// palette, velocity damping that brings the ink to rest, no sunrays or dithering texture.
import { createGL } from './glKit.js';

const STEPS = 156;
const DT = 1 / 60;
const PRESSURE = 0.8;
const PRESSURE_ITERATIONS = 20;
const CURL = 40;

const splatShader = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const advectionShader = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform vec2 dyeTexelSize;
  uniform float dt;
  uniform float dissipation;

  vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }

  void main () {
  #ifdef MANUAL_FILTERING
    vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
    vec4 result = bilerp(uSource, coord, dyeTexelSize);
  #else
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
  #endif
    float decay = 1.0 + dissipation * dt;
    gl_FragColor = result / decay;
  }
`;

const divergenceShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const curlShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const vorticityShader = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity += force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const pressureShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const gradientSubtractShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const clearShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;

  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`;

const bloomPrefilterShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform vec3 curve;
  uniform float threshold;

  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float br = max(c.r, max(c.g, c.b));
    float rq = clamp(br - curve.x, 0.0, curve.y);
    rq = curve.z * rq * rq;
    c *= max(rq, br - threshold) / max(br, 0.0001);
    gl_FragColor = vec4(c, 0.0);
  }
`;

const bloomBlurShader = `
  precision mediump float;
  precision mediump sampler2D;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uTexture;
  uniform float intensity;

  void main () {
    vec4 sum = vec4(0.0);
    sum += texture2D(uTexture, vL);
    sum += texture2D(uTexture, vR);
    sum += texture2D(uTexture, vT);
    sum += texture2D(uTexture, vB);
    sum *= 0.25;
  #ifdef FINAL
    sum *= intensity;
  #endif
    gl_FragColor = sum;
  }
`;

const displayShader = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uTexture;
  uniform sampler2D uBloom;
  uniform vec2 texelSize;

  vec3 linearToGamma (vec3 color) {
    color = max(color, vec3(0));
    return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
  }

  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    vec3 lc = texture2D(uTexture, vL).rgb;
    vec3 rc = texture2D(uTexture, vR).rgb;
    vec3 tc = texture2D(uTexture, vT).rgb;
    vec3 bc = texture2D(uTexture, vB).rgb;
    float dx = length(rc) - length(lc);
    float dy = length(tc) - length(bc);
    vec3 n = normalize(vec3(dx, dy, length(texelSize)));
    vec3 l = vec3(0.0, 0.0, 1.0);
    float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
    c *= diffuse;
    vec3 bloom = linearToGamma(texture2D(uBloom, vUv).rgb);
    c += bloom;
    float a = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c, a);
  }
`;

// Portfolio palette, scaled like the reference's 10x splat colours.
const acid = [1.18, 1.32, 0.62];
const moss = [0.04, 0.55, 0.42];
const paper = [0.92, 0.95, 0.86];

// Jets: [from step, to step, x, y, dx, dy, colour, radius]. Coordinates are 0..1, y up.
const jets = [
  [0, 6, 0.18, 0.45, 980, 120, acid, 0.0012],
  [0, 6, 0.82, 0.55, -980, -120, moss, 0.0013],
  [9, 12, 0.5, 0.06, 60, 760, paper, 0.0007],
  [15, 18, 0.3, 0.9, 260, -520, acid, 0.0006],
  [15, 18, 0.72, 0.1, -260, 520, moss, 0.0006],
];

export function createInkBloom(canvas) {
  const kit = createGL(canvas);
  if (!kit) return null;
  const { gl, ext } = kit;
  const compact = canvas.clientWidth < 560;
  const filter = ext.linear ? gl.LINEAR : gl.NEAREST;
  const type = ext.halfFloatType;
  const simH = 128;
  const dyeH = compact ? 448 : 640;

  const velocity = kit.doubleFbo(Math.round(simH * 1.5), simH, ext.formatRG, type, filter);
  const dye = kit.doubleFbo(Math.round(dyeH * 1.5), dyeH, ext.formatRGBA, type, filter);
  const divergence = kit.fbo(velocity.width, velocity.height, ext.formatR, type, gl.NEAREST);
  const curl = kit.fbo(velocity.width, velocity.height, ext.formatR, type, gl.NEAREST);
  const pressure = kit.doubleFbo(velocity.width, velocity.height, ext.formatR, type, gl.NEAREST);
  const bloomBase = kit.fbo(256 * 1.5, 256, ext.formatRGBA, type, filter);
  const bloomLevels = [];
  for (let i = 1; i < 8; i++) {
    const width = bloomBase.width >> i;
    const height = bloomBase.height >> i;
    if (width < 2 || height < 2) break;
    bloomLevels.push(kit.fbo(width, height, ext.formatRGBA, type, filter));
  }

  const manual = ext.linear ? [] : ['MANUAL_FILTERING'];
  const programs = {
    splat: kit.program(splatShader),
    advection: kit.program(advectionShader, manual),
    divergence: kit.program(divergenceShader),
    curl: kit.program(curlShader),
    vorticity: kit.program(vorticityShader),
    pressure: kit.program(pressureShader),
    gradient: kit.program(gradientSubtractShader),
    clear: kit.program(clearShader),
    prefilter: kit.program(bloomPrefilterShader),
    blur: kit.program(bloomBlurShader),
    blurFinal: kit.program(bloomBlurShader, ['FINAL']),
    display: kit.program(displayShader),
  };

  function splat(x, y, dx, dy, color, radius) {
    const { splat: p } = programs;
    p.bind();
    gl.uniform1i(p.uniforms.uTarget, velocity.read.attach(0));
    gl.uniform1f(p.uniforms.aspectRatio, 1.5);
    gl.uniform2f(p.uniforms.point, x, y);
    gl.uniform3f(p.uniforms.color, dx, dy, 0);
    gl.uniform1f(p.uniforms.radius, radius * 1.5);
    kit.blit(velocity.write);
    velocity.swap();
    gl.uniform1i(p.uniforms.uTarget, dye.read.attach(0));
    gl.uniform3f(p.uniforms.color, ...color);
    kit.blit(dye.write);
    dye.swap();
  }

  function step(index) {
    for (const [from, to, x, y, dx, dy, color, radius] of jets) {
      if (index < from || index > to) continue;
      const fade = 1 - (index - from) / (to - from + 1);
      const sway = Math.sin(index * 0.45) * 0.012;
      splat(x + sway, y - sway, dx * fade, dy * fade, color.map(channel => channel * 0.42 * (0.35 + fade)), radius);
    }

    const late = Math.min(1, Math.max(0, (index - 44) / (STEPS - 44)));
    const velocityDissipation = 0.2 + 11 * late * late;
    gl.disable(gl.BLEND);

    const p = programs;
    p.curl.bind();
    gl.uniform2f(p.curl.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(p.curl.uniforms.uVelocity, velocity.read.attach(0));
    kit.blit(curl);

    p.vorticity.bind();
    gl.uniform2f(p.vorticity.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(p.vorticity.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(p.vorticity.uniforms.uCurl, curl.attach(1));
    gl.uniform1f(p.vorticity.uniforms.curl, CURL * (1 - late * 0.8));
    gl.uniform1f(p.vorticity.uniforms.dt, DT);
    kit.blit(velocity.write);
    velocity.swap();

    p.divergence.bind();
    gl.uniform2f(p.divergence.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(p.divergence.uniforms.uVelocity, velocity.read.attach(0));
    kit.blit(divergence);

    p.clear.bind();
    gl.uniform1i(p.clear.uniforms.uTexture, pressure.read.attach(0));
    gl.uniform1f(p.clear.uniforms.value, PRESSURE);
    kit.blit(pressure.write);
    pressure.swap();

    p.pressure.bind();
    gl.uniform2f(p.pressure.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(p.pressure.uniforms.uDivergence, divergence.attach(0));
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(p.pressure.uniforms.uPressure, pressure.read.attach(1));
      kit.blit(pressure.write);
      pressure.swap();
    }

    p.gradient.bind();
    gl.uniform2f(p.gradient.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(p.gradient.uniforms.uPressure, pressure.read.attach(0));
    gl.uniform1i(p.gradient.uniforms.uVelocity, velocity.read.attach(1));
    kit.blit(velocity.write);
    velocity.swap();

    p.advection.bind();
    gl.uniform2f(p.advection.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    if (!ext.linear) gl.uniform2f(p.advection.uniforms.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY);
    const velocityId = velocity.read.attach(0);
    gl.uniform1i(p.advection.uniforms.uVelocity, velocityId);
    gl.uniform1i(p.advection.uniforms.uSource, velocityId);
    gl.uniform1f(p.advection.uniforms.dt, DT);
    gl.uniform1f(p.advection.uniforms.dissipation, velocityDissipation);
    kit.blit(velocity.write);
    velocity.swap();

    if (!ext.linear) gl.uniform2f(p.advection.uniforms.dyeTexelSize, dye.texelSizeX, dye.texelSizeY);
    gl.uniform1i(p.advection.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(p.advection.uniforms.uSource, dye.read.attach(1));
    gl.uniform1f(p.advection.uniforms.dissipation, 0.05);
    kit.blit(dye.write);
    dye.swap();
  }

  function bloom() {
    const threshold = 0.55;
    const knee = threshold * 0.7 + 0.0001;
    const p = programs;
    gl.disable(gl.BLEND);
    p.prefilter.bind();
    gl.uniform3f(p.prefilter.uniforms.curve, threshold - knee, knee * 2, 0.25 / knee);
    gl.uniform1f(p.prefilter.uniforms.threshold, threshold);
    gl.uniform1i(p.prefilter.uniforms.uTexture, dye.read.attach(0));
    kit.blit(bloomBase);

    let last = bloomBase;
    p.blur.bind();
    for (const level of bloomLevels) {
      gl.uniform2f(p.blur.uniforms.texelSize, last.texelSizeX, last.texelSizeY);
      gl.uniform1i(p.blur.uniforms.uTexture, last.attach(0));
      kit.blit(level);
      last = level;
    }
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.enable(gl.BLEND);
    for (let i = bloomLevels.length - 2; i >= 0; i--) {
      gl.uniform2f(p.blur.uniforms.texelSize, last.texelSizeX, last.texelSizeY);
      gl.uniform1i(p.blur.uniforms.uTexture, last.attach(0));
      kit.blit(bloomLevels[i]);
      last = bloomLevels[i];
    }
    gl.disable(gl.BLEND);
    p.blurFinal.bind();
    gl.uniform2f(p.blurFinal.uniforms.texelSize, last.texelSizeX, last.texelSizeY);
    gl.uniform1i(p.blurFinal.uniforms.uTexture, last.attach(0));
    gl.uniform1f(p.blurFinal.uniforms.intensity, 0.85);
    kit.blit(bloomBase);
  }

  let done = 0;
  return {
    advance(progress) {
      const target = Math.round(STEPS * progress);
      while (done < target) step(done++);
    },
    render() {
      bloom();
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.BLEND);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const { display } = programs;
      display.bind();
      gl.uniform2f(display.uniforms.texelSize, 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);
      gl.uniform1i(display.uniforms.uTexture, dye.read.attach(0));
      gl.uniform1i(display.uniforms.uBloom, bloomBase.attach(1));
      kit.blit(null);
    },
    dispose: () => kit.dispose(),
  };
}
