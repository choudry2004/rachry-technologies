import { useEffect, useRef } from 'react';

import { company } from '@/data/company.js';
/** Short, session-once, non-blocking brand signature for motion-enabled visitors. */
export function Preloader() {
  const el = useRef(null),
    n = useRef(null);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    try {
      if (sessionStorage.getItem('studio-signature')) return;
      sessionStorage.setItem('studio-signature', '1');
    } catch {
      return;
    }
    const node = el.current;
    let frame = 0;
    const start = performance.now();
    function update(t) {
      if (motion.matches) {
        node.hidden = true;
        return;
      }
      const p = Math.min(1, (t - start) / 520);
      node.hidden = false;
      n.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
      if (p < 1) frame = requestAnimationFrame(update);
      else node.hidden = true;
    }
    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      node.hidden = true;
      try {
        if (performance.now() - start < 30) sessionStorage.removeItem('studio-signature');
      } catch {
        /* Storage can be unavailable. */
      }
    };
  }, []);
  return (
    <div ref={el} className="preloader" hidden aria-hidden="true">
      {company.name}
      <span ref={n} />
    </div>
  );
}
