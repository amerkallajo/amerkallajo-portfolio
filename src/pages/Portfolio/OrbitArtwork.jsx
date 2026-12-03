import { useEffect, useRef, useState } from 'react';
import { drawOrbit } from './orbitScene.js';

const FRAME_INTERVAL = 1000 / 30;

export default function OrbitArtwork({ copy }) {
  const canvas = useRef(null);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext('2d');
    if (!context) return undefined;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let lastFrame;
    let frame;
    let inView = false;

    function render() {
      if (!width || !height) return;
      drawOrbit(context, width, height, elapsed.current);
    }

    function resize() {
      const rect = surface.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const density = Math.min(window.devicePixelRatio || 1, 1.6);
      surface.width = Math.round(width * density);
      surface.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      render();
      surface.dataset.ready = 'true';
    }

    function tick(now) {
      lastFrame ??= now;
      const delta = now - lastFrame;
      if (delta >= FRAME_INTERVAL - 1) {
        elapsed.current += Math.min(delta, 80) / 1000;
        lastFrame = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }

    function updatePlayback() {
      if (paused || motion.matches || !inView || document.hidden) {
        cancelAnimationFrame(frame);
        frame = lastFrame = undefined;
      } else {
        frame ??= requestAnimationFrame(tick);
      }
    }

    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }, { threshold: 0.08 });

    resize();
    size.observe(surface);
    visibility.observe(surface);
    motion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      motion.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, [paused]);

  return (
    <figure className="folio-instrument">
      <div className="folio-instrument__field">
        <div className="folio-instrument__grid" aria-hidden="true"><span /><span /></div>
        <canvas className="folio-instrument__canvas" ref={canvas} aria-hidden="true" />
        <span className="folio-instrument__still" aria-hidden="true"><i /><i /><i /><i /></span>
      </div>
      <figcaption className="folio-instrument__caption">
        <span className="folio-instrument__caption-title"><i aria-hidden="true" />{copy.artTitle}</span>
        <button type="button" className="folio-instrument__control" onClick={() => setPaused((wasPaused) => !wasPaused)}>
          <span className="folio-instrument__control-icon" data-paused={paused} aria-hidden="true" />
          {paused ? copy.artPlay : copy.artPause}
        </button>
      </figcaption>
    </figure>
  );
}
