// WebGL helpers adapted from WebGL Fluid Simulation by Pavel Dobryakov (MIT).
// https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/a2d292931f19d9b3b9f564e23e6c32729d2121c3/script.js
// Changes: module form, no globals or analytics, optional float32 targets, explicit disposal.

export const baseVertexShader = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

function supportRenderTextureFormat(gl, internalFormat, format, type) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(fbo);
  gl.deleteTexture(texture);
  return ok;
}

function getSupportedFormat(gl, internalFormat, format, type) {
  if (supportRenderTextureFormat(gl, internalFormat, format, type)) return { internalFormat, format };
  if (internalFormat === gl.R16F) return getSupportedFormat(gl, gl.RG16F, gl.RG, type);
  if (internalFormat === gl.RG16F) return getSupportedFormat(gl, gl.RGBA16F, gl.RGBA, type);
  return null;
}

export function createGL(canvas) {
  const params = { alpha: true, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: true };
  let gl = canvas.getContext('webgl2', params);
  const isWebGL2 = Boolean(gl);
  if (!gl) gl = canvas.getContext('webgl', params);
  if (!gl) return null;

  let halfFloat;
  let linear;
  let float32 = null;
  if (isWebGL2) {
    const colorFloat = gl.getExtension('EXT_color_buffer_float');
    linear = gl.getExtension('OES_texture_float_linear');
    if (colorFloat && supportRenderTextureFormat(gl, gl.RGBA32F, gl.RGBA, gl.FLOAT)) {
      float32 = { internalFormat: gl.RGBA32F, format: gl.RGBA, type: gl.FLOAT };
    }
  } else {
    halfFloat = gl.getExtension('OES_texture_half_float');
    linear = gl.getExtension('OES_texture_half_float_linear');
    if (!halfFloat) return null;
  }

  const halfFloatType = isWebGL2 ? gl.HALF_FLOAT : halfFloat.HALF_FLOAT_OES;
  const formatRGBA = isWebGL2 ? getSupportedFormat(gl, gl.RGBA16F, gl.RGBA, halfFloatType) : getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatType);
  const formatRG = isWebGL2 ? getSupportedFormat(gl, gl.RG16F, gl.RG, halfFloatType) : formatRGBA;
  const formatR = isWebGL2 ? getSupportedFormat(gl, gl.R16F, gl.RED, halfFloatType) : formatRGBA;
  if (!formatRGBA || !formatRG || !formatR) return null;

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  const elements = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);

  const shaders = new Map();
  function compile(type, source, keywords = []) {
    const full = keywords.map(word => `#define ${word}\n`).join('') + source;
    const key = type + full;
    if (shaders.has(key)) return shaders.get(key);
    const shader = gl.createShader(type);
    gl.shaderSource(shader, full);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    shaders.set(key, shader);
    return shader;
  }

  const textures = [];
  const framebuffers = [];
  const programs = [];

  return {
    gl,
    ext: { formatRGBA, formatRG, formatR, halfFloatType, float32, linear: Boolean(linear) },

    program(fragmentSource, keywords, vertexSource = baseVertexShader) {
      const program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource, keywords));
      gl.bindAttribLocation(program, 0, 'aPosition');
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      programs.push(program);
      const uniforms = {};
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const name = gl.getActiveUniform(program, i).name.replace(/\[0\]$/, '');
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      return { uniforms, bind: () => gl.useProgram(program) };
    },

    fbo(width, height, { internalFormat, format }, type, filter) {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, type, null);
      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      textures.push(texture);
      framebuffers.push(fbo);
      return {
        fbo, width, height, texelSizeX: 1 / width, texelSizeY: 1 / height,
        attach(id) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    },

    doubleFbo(width, height, format, type, filter) {
      let read = this.fbo(width, height, format, type, filter);
      let write = this.fbo(width, height, format, type, filter);
      return {
        width, height, texelSizeX: read.texelSizeX, texelSizeY: read.texelSizeY,
        get read() { return read; },
        get write() { return write; },
        swap() { [read, write] = [write, read]; },
      };
    },

    blit(target) {
      if (target) {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    },

    dispose() {
      textures.forEach(texture => gl.deleteTexture(texture));
      framebuffers.forEach(fbo => gl.deleteFramebuffer(fbo));
      programs.forEach(program => gl.deleteProgram(program));
      shaders.forEach(shader => gl.deleteShader(shader));
      gl.deleteBuffer(quad);
      gl.deleteBuffer(elements);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
