import { useCallback } from 'react';
import { useReveal } from './useReveal.js';

const density = () => Math.min(window.devicePixelRatio || 1, 1.75);

// Mounts a canvas scene ({ advance(progress), render(), dispose() }) that plays once when it is
// on screen and holds its last frame. create(canvas) returns null when WebGL is unavailable.
export function SceneStage({ create, duration, onFallback, className = 'scene-stage' }) {
  const prepare = useCallback(element => {
    const canvas = document.createElement('canvas');
    canvas.className = 'scene-stage__canvas';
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
      console.warn('Scene unavailable', error);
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
  return <div className={className} ref={field} />;
}
