import { drawLightwell } from './lightwell.js';
import { drawSignalTrace, trace } from './signalTrace.js';
import { LayeredReveal } from './LayeredReveal.jsx';
import { variants } from './labCopy.js';
import { phase, useReveal } from '../../scenes/useReveal.js';

function prepareCanvas(element, draw) {
  const canvas = element.querySelector('canvas');
  const context = canvas.getContext?.('2d');
  if (!context) return null;

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio || 1, 1.65);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (canvas.width === pixelWidth && canvas.height === pixelHeight) return false;
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    return true;
  }

  resize();

  return {
    draw(progress) {
      const { width, height } = canvas;
      if (!width || !height) return;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, width, height);

      const scale = Math.min(width / 720, height / 480);
      context.setTransform(scale, 0, 0, scale, (width - 720 * scale) / 2, (height - 480 * scale) / 2);
      draw(context, progress);
      if (!canvas.hasAttribute('data-ready')) canvas.setAttribute('data-ready', '');
    },
    observeSize(redraw) {
      function onResize() {
        if (resize()) redraw();
      }
      if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(onResize);
        observer.observe(canvas);
        return () => observer.disconnect();
      }
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    },
  };
}

function prepareLayers(element) {
  if (!window.CSS?.supports('transform', 'translateX(calc((1 - .5) * -197px))')) return null;
  return {
    draw(progress) {
      element.style.setProperty('--guides', phase(progress, 0, .34));
      element.style.setProperty('--rear', phase(progress, .09, .43));
      element.style.setProperty('--plate', phase(progress, .23, .62));
      element.style.setProperty('--ink-reveal', phase(progress, .48, .79));
      element.style.setProperty('--window-reveal', phase(progress, .59, .97));
    },
  };
}

function LightwellStill() {
  return (
    <svg viewBox="0 0 720 480" className="lab-surface lab-still">
      <path d="M108 307 335 202l280 110-247 115Z" fill="#192b22" stroke="#819b80" />
      <path d="M157 308 330 226l230 90-199 96Z" fill="#567761" stroke="#9db99b" />
      <path d="M157 308 361 412l199-96v16l-199 97-204-103Z" fill="#2f4d3e" stroke="#819b80" />
      <path d="M215 260V145l63-28 57 29v111l-55 33Z" fill="#557b63" stroke="#aac49c" />
      <path d="M414 318V201l63-30 52 24v111l-52 29Z" fill="#557b63" stroke="#aac49c" />
      <path d="M217 144v-31l61-29 251 85v26l-52 25Z" fill="#6e9375" stroke="#aac49c" />
      <path d="m222 111 58-26 249 83-52 25Z" fill="#9bb192" />
      <path d="M286 185l181 57-47 104-117-25Z" fill="#e0ffa22b" />
      <path d="m312 303 38-23 51 18-40 23Zm0 0 49 18 40-23v34l-41 22-48-18Z" fill="#cee58e" stroke="#ebffbc" />
    </svg>
  );
}

function TraceStill() {
  const path = trace.map(point => point.join(',')).join(' ');
  return (
    <svg viewBox="0 0 720 480" className="lab-surface lab-still">
      <defs>
        <pattern id="lab-trace-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1.35" fill="#8bbda4" fillOpacity=".42" />
        </pattern>
      </defs>
      <rect x="56" y="64" width="608" height="352" fill="url(#lab-trace-dots)" stroke="#546e5d" />
      <g fill="none" strokeLinejoin="round">
        <polyline points={path} transform="translate(0 -75)" stroke="#638f79" />
        <polyline points={path} transform="translate(0 76)" stroke="#638f79" />
        <polyline points={path} stroke="#bce894" strokeOpacity=".26" strokeWidth="16" />
        <polyline points={path} stroke="#e6f7a9" strokeWidth="3" />
      </g>
      {trace.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#e6f7a9" />)}
    </svg>
  );
}

const scenes = {
  a: { Frame: LightwellStill, canvas: true, duration: 2700, prepare: field => prepareCanvas(field, drawLightwell) },
  b: { Frame: TraceStill, canvas: true, duration: 2850, prepare: field => prepareCanvas(field, drawSignalTrace) },
  c: { Frame: LayeredReveal, canvas: false, duration: 2600, prepare: prepareLayers },
};

export function LabArtwork({ variant, copy }) {
  const { Frame, canvas, duration, prepare } = scenes[variant];
  const field = useReveal(duration, prepare);

  return (
    <figure className="folio-instrument lab-artwork" data-variant={variant}>
      <div className="folio-instrument__field lab-field" ref={field} aria-hidden="true">
        {canvas && <canvas className="lab-surface" />}
        <Frame />
      </div>
      <figcaption className="folio-instrument__caption lab-caption">
        <span className="folio-instrument__caption-title"><i aria-hidden="true" />{copy[variant][0]}</span>
        <span className="lab-caption__descriptions">
          {variants.map(id => (
            <span key={id} aria-hidden={id !== variant}>{copy[id][1]}</span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
