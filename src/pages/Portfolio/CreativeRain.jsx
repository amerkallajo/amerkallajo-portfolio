import { useEffect, useRef, useState } from 'react';
import { animateSky } from './animateSky.js';

const tools = ['camera', 'code', 'megaphone', 'pen', 'chart', 'cursor'];
const playback = {
  ar: ['إيقاف الحركة', 'تشغيل الحركة'],
  en: ['Pause motion', 'Play motion'],
  de: ['Animation pausieren', 'Animation abspielen'],
};

export default function CreativeRain({ lang }) {
  const sky = useRef(null);
  const reduce = '(prefers-reduced-motion: reduce)';
  const [paused, setPaused] = useState(() => matchMedia(reduce).matches);
  const scene = useRef(null);

  useEffect(() => {
    const preference = matchMedia(reduce);
    const update = () => setPaused(preference.matches);
    preference.addEventListener('change', update);
    scene.current = animateSky(sky.current);
    return () => {
      scene.current.dispose();
      preference.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => scene.current.pause(paused), [paused]);

  return <>
    <div className="hero-sky" ref={sky} aria-hidden="true" dir="ltr" data-motion={paused ? 'paused' : 'playing'}>
      <canvas />
      {tools.map(tool => (
        <img key={tool} className={`hero-tool hero-tool--${tool}`} alt="" width="428" height="428"
          src={`/images/hero/${tool}.webp`} draggable="false" />
      ))}
    </div>
    <button className="hero-playback" type="button" aria-label={playback[lang][Number(paused)]} onClick={() => setPaused(!paused)}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={paused ? 'M6 3.5 16.5 10 6 16.5Z' : 'M5.5 4h3v12h-3zM11.5 4h3v12h-3z'} />
      </svg>
    </button>
  </>;
}
