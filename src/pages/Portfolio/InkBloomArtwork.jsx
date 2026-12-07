import { useCallback, useState } from 'react';
import { SceneStage } from '../../scenes/SceneStage.jsx';
import { createInkBloom } from '../../scenes/inkBloom.js';

export default function InkBloomArtwork({ copy }) {
  const [fallback, setFallback] = useState(false);
  const showFallback = useCallback(() => setFallback(true), []);

  return (
    <figure className="folio-instrument">
      <div className="folio-instrument__field folio-instrument__field--ink" aria-hidden="true">
        {fallback
          ? <img className="folio-instrument__still" src="/images/hero/ink-bloom.webp" alt="" width="720" height="480" decoding="async" />
          : <SceneStage className="scene-stage folio-instrument__stage" create={createInkBloom} duration={2600} onFallback={showFallback} />}
      </div>
      <figcaption className="folio-instrument__caption">
        <span className="folio-instrument__caption-title"><i aria-hidden="true" />{copy.artTitle}</span>
      </figcaption>
    </figure>
  );
}
