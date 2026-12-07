import { useCallback, useEffect, useState } from 'react';
import { useReveal } from '../AnimationLab/useReveal.js';
import { variants } from './labCopy.js';

const scenes = {
  a: { duration: 2600, load: () => import('./inkBloom.js').then(module => module.createInkBloom) },
  b: { duration: 4200, load: () => import('./coralGrowth.js').then(module => module.createCoralGrowth) },
  c: { duration: 3400, load: () => import('./liquidChrome.js').then(module => module.createLiquidChrome) },
};

const density = () => Math.min(window.devicePixelRatio || 1, 1.75);

function Stage({ create, duration, onFallback }) {
  const prepare = useCallback(element => {
    const canvas = document.createElement('canvas');
    canvas.className = 'lab-surface lab2-canvas';
    element.append(canvas);

    function size() {
      const width = Math.round(canvas.clientWidth * density());
      const height = Math.round(canvas.clientHeight * density());
      if (!width || !height || (canvas.width === width && canvas.height === height)) return false;
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    size();

    let scene = null;
    try {
      scene = create(canvas);
    } catch (error) {
      console.warn('Animation Lab scene unavailable', error);
    }
    if (!scene) {
      canvas.remove();
      onFallback();
      return null;
    }

    return {
      draw(progress) {
        scene.advance(progress);
        scene.render();
        canvas.dataset.ready = '';
      },
      observeSize(redraw) {
        const observer = new ResizeObserver(() => { if (size()) redraw(); });
        observer.observe(canvas);
        return () => {
          observer.disconnect();
          scene.dispose();
          canvas.remove();
        };
      },
    };
  }, [create, onFallback]);

  const field = useReveal(duration, prepare);
  return <div className="lab2-stage" ref={field} />;
}

export function LabArtworkV2({ variant, copy }) {
  const { duration, load } = scenes[variant];
  const [create, setCreate] = useState(null);
  const [fallback, setFallback] = useState(false);
  const showFallback = useCallback(() => setFallback(true), []);

  useEffect(() => {
    let live = true;
    load().then(
      factory => { if (live) setCreate(() => factory); },
      () => { if (live) setFallback(true); },
    );
    return () => { live = false; };
  }, [load]);

  return (
    <figure className="folio-instrument lab-artwork lab2-artwork" data-variant={variant}>
      <div className="folio-instrument__field lab-field lab2-field" aria-hidden="true">
        {fallback
          ? <img className="lab-surface lab2-still" src={`/animation-lab-v2/${variant}.webp`} alt="" width="720" height="480" decoding="async" />
          : create && <Stage create={create} duration={duration} onFallback={showFallback} />}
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
