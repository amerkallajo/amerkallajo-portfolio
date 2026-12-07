// Coral Growth. The Gray-Scott update (diffusion rates, Laplacian, feed and kill terms and the
// 0.9 seed value) comes from pmneila's jsexp reaction-diffusion demo (BSD-3-Clause), pinned at 09dca94:
// https://github.com/pmneila/jsexp/blob/09dca9404667417201017501498f2833622e51d3/grayscott/index.html
// Changes: raw WebGL instead of three.js r50, scripted staggered seeds instead of mouse brushes,
// a fixed step budget, the "coral" feed/kill pair, and an embossed display shader in the portfolio palette.
import { createGL } from '../../scenes/glKit.js';

const WIDTH = 180;
const HEIGHT = 120;
const STEPS = 4600;

const gsShader = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D tSource;
  uniform vec2 texel;
  uniform float delta;
  uniform vec4 seeds[8];
  uniform int seedCount;

  void main () {
    vec2 uv = texture2D(tSource, vUv).rg;
    vec2 uv0 = texture2D(tSource, vUv + vec2(-texel.x, 0.0)).rg;
    vec2 uv1 = texture2D(tSource, vUv + vec2(texel.x, 0.0)).rg;
    vec2 uv2 = texture2D(tSource, vUv + vec2(0.0, -texel.y)).rg;
    vec2 uv3 = texture2D(tSource, vUv + vec2(0.0, texel.y)).rg;
    vec2 lapl = (uv0 + uv1 + uv2 + uv3 - 4.0 * uv);

    // Coral in the middle, finer branching towards the edges.
    float edge = smoothstep(0.2, 0.75, length((vUv - vec2(0.42, 0.45)) * vec2(1.5, 1.0)));
    float feed = mix(0.0545, 0.058, edge);
    float kill = mix(0.062, 0.0609, edge);

    float du = 0.2097 * lapl.r - uv.r * uv.g * uv.g + feed * (1.0 - uv.r);
    float dv = 0.105 * lapl.g + uv.r * uv.g * uv.g - (feed + kill) * uv.g;
    vec2 dst = uv + delta * vec2(du, dv);

    for (int i = 0; i < 8; i++) {
      if (i >= seedCount) break;
      vec2 diff = (vUv - seeds[i].xy) / texel;
      if (dot(diff, diff) < seeds[i].z) dst.g = 0.9;
    }
    gl_FragColor = vec4(dst.r, dst.g, 0.0, 1.0);
  }
`;

const initShader = `
  precision highp float;
  void main () {
    gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
  }
`;

const displayShader = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D tSource;
  uniform vec2 texel;

  float sampleV (vec2 uv) {
    vec2 st = uv / texel - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    fuv = fuv * fuv * (3.0 - 2.0 * fuv);
    float a = texture2D(tSource, (iuv + vec2(0.5, 0.5)) * texel).g;
    float b = texture2D(tSource, (iuv + vec2(1.5, 0.5)) * texel).g;
    float c = texture2D(tSource, (iuv + vec2(0.5, 1.5)) * texel).g;
    float d = texture2D(tSource, (iuv + vec2(1.5, 1.5)) * texel).g;
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }

  void main () {
    float v = sampleV(vUv);
    float h = smoothstep(0.12, 0.34, v);
    float dx = sampleV(vUv + vec2(texel.x * 0.6, 0.0)) - sampleV(vUv - vec2(texel.x * 0.6, 0.0));
    float dy = sampleV(vUv + vec2(0.0, texel.y * 0.6)) - sampleV(vUv - vec2(0.0, texel.y * 0.6));
    vec3 n = normalize(vec3(-dx * 7.0, -dy * 7.0, 1.0));
    vec3 light = normalize(vec3(-0.55, 0.6, 0.75));
    float diffuse = clamp(dot(n, light), 0.0, 1.0);
    float spec = pow(clamp(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);

    vec3 deep = vec3(0.075, 0.13, 0.1);
    vec3 moss = vec3(0.2, 0.42, 0.3);
    vec3 acid = vec3(0.87, 0.93, 0.61);
    vec3 ridge = mix(moss, acid, smoothstep(0.35, 0.95, h * (0.55 + 0.6 * diffuse)));
    vec3 color = mix(deep, ridge, h) * (0.62 + 0.5 * diffuse) + spec * 0.35 * h;
    vec2 inset = min(vUv, 1.0 - vUv) * vec2(1.5, 1.0);
    float frame = smoothstep(0.0, 0.16, min(inset.x, inset.y));
    float alpha = clamp(h * 1.1 + 0.08 * diffuse * step(0.02, v), 0.0, 1.0) * mix(0.25, 1.0, frame);
    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

// Seeds: [step, x, y, radius² in cells]. y is up.
const seedPlan = [
  [0, 0.34, 0.42, 5], [0, 0.4, 0.5, 4],
  [260, 0.64, 0.62, 5], [420, 0.16, 0.7, 4],
  [560, 0.74, 0.26, 4], [700, 0.5, 0.16, 4],
  [820, 0.88, 0.78, 4], [940, 0.1, 0.18, 4],
];

export function createCoralGrowth(canvas) {
  const kit = createGL(canvas);
  if (!kit) return null;
  const { gl, ext } = kit;
  const format = ext.float32 ?? { ...ext.formatRGBA, type: ext.halfFloatType };
  const state = kit.doubleFbo(WIDTH, HEIGHT, format, format.type, gl.NEAREST);
  const programs = { gs: kit.program(gsShader), init: kit.program(initShader), display: kit.program(displayShader) };

  programs.init.bind();
  kit.blit(state.read);
  kit.blit(state.write);

  const seedData = new Float32Array(32);

  function step(index) {
    let count = 0;
    for (const [at, x, y, radius] of seedPlan) {
      if (index < at || index > at + 6) continue;
      seedData.set([x, y, radius, 0], count * 4);
      count++;
    }
    const { gs } = programs;
    gs.bind();
    gl.uniform1i(gs.uniforms.tSource, state.read.attach(0));
    gl.uniform2f(gs.uniforms.texel, 1 / WIDTH, 1 / HEIGHT);
    gl.uniform1f(gs.uniforms.delta, 1);
    gl.uniform4fv(gs.uniforms.seeds, seedData);
    gl.uniform1i(gs.uniforms.seedCount, count);
    kit.blit(state.write);
    state.swap();
  }

  let done = 0;
  return {
    advance(progress) {
      const target = Math.round(STEPS * progress);
      gl.disable(gl.BLEND);
      while (done < target) step(done++);
    },
    render() {
      gl.disable(gl.BLEND);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      const { display } = programs;
      display.bind();
      gl.uniform1i(display.uniforms.tSource, state.read.attach(0));
      gl.uniform2f(display.uniforms.texel, 1 / WIDTH, 1 / HEIGHT);
      kit.blit(null);
    },
    dispose: () => kit.dispose(),
  };
}
