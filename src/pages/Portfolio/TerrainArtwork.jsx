import { useEffect, useRef } from 'react';
import { drawTerrain } from './terrainScene.js';

const revealDuration = 2600;

export default function TerrainArtwork({ copy }) {
  const canvas = useRef(null);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext('2d');
    if (!context) return undefined;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width, height, frame, start;
    let inView = false;
    let complete = reduced.matches;
    let horizontal = 0;
    let vertical = 0;

    function render(progress = 1) {
      if (width && height) drawTerrain(context, width, height, { progress, horizontal, vertical });
    }

    function resize() {
      const rect = surface.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const density = Math.min(window.devicePixelRatio || 1, 1.7);
      surface.width = Math.round(width * density);
      surface.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      if (complete || !start) render(complete ? 1 : .12);
      surface.dataset.ready = 'true';
    }

    function settle() {
      cancelAnimationFrame(frame);
      frame = undefined;
      complete = true;
      horizontal = vertical = 0;
      render();
      surface.dataset.motion = 'settled';
    }

    function tick(now) {
      start ??= now;
      const t = Math.min((now - start) / revealDuration, 1);
      if (t === 1) { settle(); return; }
      render(.12 + .88 * (1 - (1 - t) ** 2));
      frame = requestAnimationFrame(tick);
    }

    function visibility() {
      if (reduced.matches || (start && (!inView || document.hidden))) { settle(); return; }
      if (!complete && inView && !document.hidden && frame === undefined) {
        surface.dataset.motion = 'revealing';
        frame = requestAnimationFrame(tick);
      }
    }

    function look(event) {
      if (event.pointerType !== 'mouse' || reduced.matches || !complete || !inView || document.hidden) return;
      const rect = surface.getBoundingClientRect();
      horizontal = (event.clientX - rect.left) / rect.width * 2 - 1;
      vertical = (event.clientY - rect.top) / rect.height * 2 - 1;
      frame ??= requestAnimationFrame(() => { frame = undefined; render(); });
    }

    const size = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    }, { threshold: .12 });
    resize();
    if (complete) settle();
    size.observe(surface);
    intersection.observe(surface);
    surface.addEventListener('pointermove', look);
    surface.addEventListener('pointerleave', resetView);
    reduced.addEventListener('change', visibility);
    document.addEventListener('visibilitychange', visibility);
    function resetView() { if (complete) settle(); }

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      intersection.disconnect();
      surface.removeEventListener('pointermove', look);
      surface.removeEventListener('pointerleave', resetView);
      reduced.removeEventListener('change', visibility);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  return (
    <figure className="folio-instrument">
      <div className="folio-instrument__field">
        <div className="folio-instrument__grid" aria-hidden="true" />
        <svg className="folio-instrument__still" viewBox="0 0 640 420" aria-hidden="true">
          <path d="M75 224 238 102l111 48 81-38 133 119-156 98Z" fill="#355b45" stroke="#719d78" />
          <path d="m75 224 331 105 157-98v24l-157 105-331-111Z" fill="#1c392c" stroke="#719d78" />
          <path d="m111 235 88-26 39-55 43 53 130 40 77-41" fill="none" stroke="#daffae" strokeWidth="2" />
        </svg>
        <canvas className="folio-instrument__canvas" ref={canvas} aria-hidden="true" />
      </div>
      <figcaption className="folio-instrument__caption">
        <span className="folio-instrument__caption-title"><i aria-hidden="true" />{copy.artTitle}</span>
      </figcaption>
    </figure>
  );
}
