import { useLayoutEffect } from 'react';

// Observe each reveal separately so filtered lists and late-mounted routes
// behave like the initial page. Keep visible and previously passed content
// readable when the browser restores a scroll position or follows an anchor.
function trackMotion(root) {
  const reveals = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      target.dataset.entered = String(isIntersecting || boundingClientRect.top < 0);
    }
  });
  const panels = new Set();
  const visit = (node, added) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    function register(element) {
      if (element.hasAttribute('data-scroll')) {
        if (added) panels.add(element);
        else panels.delete(element);
      }
      if (element.hasAttribute('data-reveal')) {
        if (added) reveals.observe(element);
        else reveals.unobserve(element);
      }
    }
    register(node);
    node.querySelectorAll('[data-scroll],[data-reveal]').forEach(register);
  };

  let frame;
  const header = root.querySelector('.folio-header');
  function measure() {
    frame = null;
    const height = window.innerHeight;
    const range = document.documentElement.scrollHeight - height;
    const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    const values = [];
    // Read all geometry before writing styles. Only the showcase panels need continuous
    // positions, independent of how many projects are expanded.
    for (const panel of panels) {
      const box = panel.getBoundingClientRect();
      const position = panel.id === 'top'
        ? window.scrollY / box.height
        : (height - box.top) / (height + box.height);
      values.push([panel, Math.max(0, Math.min(1, position)).toFixed(4)]);
    }
    header.style.setProperty('--reading', progress);
    for (const [panel, value] of values) panel.style.setProperty('--travel', value);
  }
  function schedule() {
    frame ??= requestAnimationFrame(measure);
  }
  visit(root, true);
  const changes = new MutationObserver(records => {
    for (const record of records) {
      record.removedNodes.forEach(node => visit(node, false));
      record.addedNodes.forEach(node => visit(node, true));
    }
    schedule();
  });
  changes.observe(root, { subtree: true, childList: true });
  const sizes = new ResizeObserver(schedule);
  sizes.observe(root);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  measure();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    changes.disconnect();
    sizes.disconnect();
    reveals.disconnect();
    header.style.removeProperty('--reading');
    for (const panel of panels) panel.style.removeProperty('--travel');
    root.querySelectorAll('[data-entered]').forEach(el => delete el.dataset.entered);
  };
}

export function useScrollMotion(header) {
  useLayoutEffect(() => {
    const root = header.current.closest('.folio');
    if (!root || root.classList.contains('folio-lab')) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let stop;
    function update() {
      stop?.();
      stop = motion.matches ? null : trackMotion(root);
    }
    motion.addEventListener('change', update);
    update();
    return () => {
      motion.removeEventListener('change', update);
      stop?.();
    };
  }, [header]);
}
