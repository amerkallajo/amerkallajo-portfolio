import { useCallback, useEffect, useState } from 'react';
import { SceneStage } from '../../scenes/SceneStage.jsx';
import { variants } from './labCopy.js';

const scenes = {
  a: { duration: 2600, load: () => import('../../scenes/inkBloom.js').then(module => module.createInkBloom) },
  b: { duration: 4200, load: () => import('./coralGrowth.js').then(module => module.createCoralGrowth) },
  c: { duration: 3400, load: () => import('./liquidChrome.js').then(module => module.createLiquidChrome) },
};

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
          : create && <SceneStage className="lab2-stage" create={create} duration={duration} onFallback={showFallback} />}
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
