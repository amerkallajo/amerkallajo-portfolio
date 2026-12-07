import { useLayoutEffect, useRef } from 'react';

export const clamp = value => Math.min(1, Math.max(0, value));
export const ease = value => value * value * (3 - 2 * value);
export const phase = (progress, from, to) => ease(clamp((progress - from) / (to - from)));

export function useReveal(duration, prepare) {
  const field = useRef(null);
  useLayoutEffect(() => {
    const element = field.current;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const scene = prepare(element);
    if (!scene) {
      element.dataset.motion = 'static';
      return undefined;
    }

    let progress = 0;
    let start;
    let frame;
    let visible = false;
    let observer;

    function redraw() {
      scene.draw(progress);
    }

    function settle() {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      progress = 1;
      redraw();
      element.dataset.motion = 'settled';
      observer?.disconnect();
      document.removeEventListener('visibilitychange', update);
    }

    function tick(now) {
      start ??= now;
      progress = Math.min((now - start) / duration, 1);
      if (progress === 1) {
        settle();
        return;
      }
      redraw();
      frame = requestAnimationFrame(tick);
    }

    function update() {
      if (reduced?.matches || (start !== undefined && (!visible || document.hidden))) {
        settle();
      } else if (progress < 1 && visible && !document.hidden && frame === undefined) {
        element.dataset.motion = 'playing';
        frame = requestAnimationFrame(tick);
      }
    }

    const canAnimate = reduced?.matches === false && 'IntersectionObserver' in window && 'requestAnimationFrame' in window;
    if (canAnimate) {
      element.dataset.motion = 'waiting';
      redraw();
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= .18;
        update();
      }, { threshold: .18 });
      observer.observe(element);
      document.addEventListener('visibilitychange', update);
      reduced.addEventListener?.('change', update);
    } else {
      settle();
    }

    const cleanup = scene.observeSize?.(redraw);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      observer?.disconnect();
      reduced?.removeEventListener?.('change', update);
      document.removeEventListener('visibilitychange', update);
      cleanup?.();
    };
  }, [duration, prepare]);

  return field;
}
