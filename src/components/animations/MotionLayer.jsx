import { useEffect, useRef } from 'react';

import { PageTransition } from '@/components/layout/PageTransition.jsx';
import { Preloader } from '@/components/layout/Preloader.jsx';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';

import { CustomCursor } from './CustomCursor.jsx';
import { ScrollProgress } from './ScrollProgress.jsx';

export default function MotionLayer() {
  const layer = useRef(null);

  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let active = true,
      dispose;
    const timer = setTimeout(async () => {
      const { mountMotion } = await import('@/components/animations/runtime.js');
      if (active) dispose = mountMotion(layer.current);
    }, 60);
    return () => {
      active = false;
      clearTimeout(timer);
      dispose?.();
    };
  }, [reduced]);

  return (
    <div ref={layer} className="motion-layer" aria-hidden="true">
      <Preloader />
      <ScrollProgress />
      <PageTransition />
      <CustomCursor />
    </div>
  );
}
