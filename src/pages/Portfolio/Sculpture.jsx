import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n/useLang.js';

const labels = {
  en: {
    forms: ['Liquid knot', 'Petal', 'Infinity'],
    prev: 'Previous sculpture', next: 'Next sculpture', pause: 'Pause motion', play: 'Play motion',
    drag: 'Drag to rotate', keys: 'Rotate with the arrow keys',
  },
  de: {
    forms: ['Knoten', 'Blüte', 'Unendlich'],
    prev: 'Vorherige Skulptur', next: 'Nächste Skulptur', pause: 'Animation pausieren', play: 'Animation abspielen',
    drag: 'Zum Drehen ziehen', keys: 'Mit den Pfeiltasten drehen',
  },
  ar: {
    forms: ['عقدة سائلة', 'بتلة', 'لانهاية'],
    prev: 'المجسّم السابق', next: 'المجسّم التالي', pause: 'إيقاف الحركة', play: 'تشغيل الحركة',
    drag: 'اسحب للتدوير', keys: 'استخدم مفاتيح الأسهم للتدوير',
  },
};

function useStudio(index, paused) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const pose = useRef({ pitch: 0, yaw: 0, time: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return;
    let cancelled = false;
    function lost() {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
      surface.removeAttribute('data-ready');
      setReady(false);
    }
    surface.addEventListener('webglcontextlost', lost);
    import('../../scenes/chrome.js').then(({ studio }) => {
      if (cancelled) return;
      scene.current = studio(surface, context);
      setReady(true);
    }).catch(lost);
    return () => {
      surface.removeEventListener('webglcontextlost', lost);
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const surface = canvas.current;
    const model = scene.current;
    if (pose.current.index !== index) {
      if (pose.current.index !== undefined && !paused) {
        surface.animate([{ transform: 'scale(.76) rotate(-12deg)' }, { transform: 'none' }],
          { duration: 540, easing: 'cubic-bezier(.16,.76,.24,1)' });
      }
      pose.current = { pitch: 0, yaw: 0, time: 0, index };
    }
    let frame, last, pointer, dragging, visible = true;
    const position = pose.current;

    function draw() {
      if (!scene.current) return;
      const { time, pitch, yaw } = position;
      model.paint(index, pitch + .15 * Math.sin(time * .62), yaw + .24 * Math.sin(time * .43),
        .16 * Math.sin(time * .49), .08 * Math.sin(time * 1.15));
      if (!surface.hasAttribute('data-ready')) surface.dataset.ready = '';
    }
    function tick(now) {
      if (!last || now - last >= 1000 / 40) {
        position.time += last ? Math.min(now - last, 80) / 1000 : 0;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function playback() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !paused) frame = requestAnimationFrame(tick);
    }
    function resize() {
      if (!scene.current) return;
      const size = Math.min(1152, Math.ceil(surface.clientWidth * devicePixelRatio));
      model.resize(size);
      draw();
    }
    function down(event) {
      if (!event.isPrimary || event.button !== 0) return;
      surface.setPointerCapture(event.pointerId);
      pointer = event;
      dragging = event.pointerType !== 'touch';
    }
    function move(event) {
      if (!pointer || !surface.hasPointerCapture(event.pointerId) || !event.isPrimary) return;
      const dx = event.clientX - pointer.clientX;
      const dy = event.clientY - pointer.clientY;
      // Let vertical swipes scroll the page without nudging the sculpture.
      if (!dragging) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
        if (Math.abs(dy) >= Math.abs(dx)) {
          pointer = null;
          return;
        }
        dragging = true;
      }
      position.pitch += dy * .009;
      position.yaw += dx * .009;
      pointer = event;
      draw();
    }
    function rotate(event) {
      const angles = { ArrowRight: [0,.24], ArrowLeft: [0,-.24], ArrowDown: [.24,0], ArrowUp: [-.24,0] };
      const change = angles[event.key];
      if (!change) return;
      event.preventDefault();
      position.pitch += change[0];
      position.yaw += change[1];
      draw();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      playback();
    });
    const sizing = new ResizeObserver(resize);
    observer.observe(surface);
    sizing.observe(surface);
    surface.addEventListener('pointerdown', down);
    surface.addEventListener('pointermove', move);
    surface.addEventListener('keydown', rotate);
    document.addEventListener('visibilitychange', playback);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizing.disconnect();
      surface.removeEventListener('pointerdown', down);
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('keydown', rotate);
      document.removeEventListener('visibilitychange', playback);
    };
  }, [ready, index, paused]);
  return { canvas, ready };
}

export default function Sculpture() {
  const { lang } = useLang();
  const copy = labels[lang];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const { canvas, ready } = useStudio(index, paused);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(motion.matches);
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  return (
    <figure className="folio-instrument" data-form={index} data-motion={paused || !ready ? 'paused' : 'playing'}>
      <div className="scene-stage">
        <div className="scene-orbit" aria-hidden="true" />
        <div className="scene-satellites" aria-hidden="true"><i /><i /><i /></div>
        {!ready && <img className="folio-instrument__still" src={`/images/hero/form-${index}.webp`} alt="" fetchpriority="high" />}
        <canvas ref={canvas} tabIndex={ready ? 0 : -1} aria-label={`${copy.forms[index]}. ${copy.drag}. ${copy.keys}.`} role="img" />
        {ready && <span className="scene-tip" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10a7 4 0 1 1 6 4m3-3-3 3 3 3"/>
          </svg>{copy.drag}
        </span>}
      </div>
      <figcaption className="scene-controls" dir="ltr">
        <span aria-live="polite" aria-atomic="true" className="scene-title"><b>0{index+1}</b><i/><span dir="auto">{copy.forms[index]}</span></span>
        <button type="button" aria-label={copy.prev} onClick={() => setIndex((index + 2) % 3)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m6-6-6 6 6 6"/></svg>
        </button>
        {ready && <button type="button" aria-label={paused ? copy.play : copy.pause} onClick={() => setPaused(!paused)}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="currentColor" stroke="none" d={paused ? 'M5 3 15 9 5 15Z' : 'M5 4h2.5v10H5zM10.5 4H13v10h-2.5z'}/></svg>
        </button>}
        <button type="button" aria-label={copy.next} onClick={() => setIndex((index + 1) % 3)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-6-6 6 6-6 6"/></svg>
        </button>
      </figcaption>
    </figure>
  );
}
