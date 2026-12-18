import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n/useLang.js';
import { animateSky } from './animateSky.js';
import { animateSections } from './animateSections.js';

const tools = ['camera', 'code', 'megaphone', 'pen', 'chart', 'cursor'];
const playback = {
  ar: ['إيقاف الحركة', 'تشغيل الحركة'],
  en: ['Pause motion', 'Play motion'],
  de: ['Animation pausieren', 'Animation abspielen'],
};

const Motion = createContext(null);
const reducedMotion = '(prefers-reduced-motion: reduce)';

function useRain(animate, paused) {
  const element = useRef(null);
  const scene = useRef(null);
  useEffect(() => {
    scene.current = animate(element.current);
    return () => scene.current.dispose();
  }, [animate]);
  useEffect(() => scene.current.pause(paused), [paused]);
  return element;
}

// A visitor's pause applies to all portfolio pages, including language switches.
// Explicit playback in reduced-motion mode only lasts for this page.
export function RainFrame({ children, home = false }) {
  const [paused, setPaused] = useState(() => {
    if (matchMedia(reducedMotion).matches) return true;
    try { return sessionStorage.getItem('portfolio-rain') === 'paused'; }
    catch { return false; }
  });
  const canvas = useRain(animateSections, paused);

  function toggle() {
    setPaused(!paused);
    try {
      if (paused) sessionStorage.removeItem('portfolio-rain');
      else sessionStorage.setItem('portfolio-rain', 'paused');
    } catch { /* Playback is still available when storage is disabled. */ }
  }

  useEffect(() => {
    const preference = matchMedia(reducedMotion);
    const update = () => setPaused(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  return (
    <Motion.Provider value={{ paused, toggle }}>
      <div className={home ? 'folio rain-frame folio-home' : 'folio rain-frame'}>
        <canvas ref={canvas} className="section-rain" aria-hidden="true" data-motion={paused ? 'paused' : 'playing'} />
        {children}
      </div>
    </Motion.Provider>
  );
}

export function RainButton({ hero = false }) {
  const { lang } = useLang();
  const motion = useContext(Motion);
  if (!motion) return null;
  const { paused, toggle } = motion;
  const label = playback[lang][Number(paused)];
  return (
    <button className={hero ? 'hero-playback' : 'rain-playback'} type="button" aria-label={label} title={label} onClick={toggle}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={paused ? 'M6 3.5 16.5 10 6 16.5Z' : 'M5.5 4h3v12h-3zM11.5 4h3v12h-3z'} />
      </svg>
    </button>
  );
}

export default function CreativeRain() {
  const { paused } = useContext(Motion);
  const sky = useRain(animateSky, paused);
  return <>
    <div className="hero-sky" ref={sky} aria-hidden="true" dir="ltr" data-motion={paused ? 'paused' : 'playing'}>
      <canvas />
      {tools.map(tool => (
        <img key={tool} className={`hero-tool hero-tool--${tool}`} alt="" width="428" height="428"
          src={`/images/hero/${tool}.webp`} draggable="false" />
      ))}
    </div>
    <RainButton hero />
  </>;
}
