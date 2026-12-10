import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
/** Reset persistent motion on navigation and reveal the new route. */
export function PageTransition() {
  const curtain = useRef(null),
    previous = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    if (previous.current === pathname) return;
    const changed = previous.current !== null;
    previous.current = pathname;
    document.documentElement.removeAttribute('data-nav-away');
    window.dispatchEvent(new Event('studio:navigate'));
    if (changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const animation = curtain.current.animate(
        [
          { opacity: 0.97, transform: 'translateX(0)' },
          { opacity: 1, transform: 'translateX(101%)' },
        ],
        { duration: 380, easing: 'cubic-bezier(.65,.05,.25,1)' },
      );
      return () => animation.cancel();
    }
  }, [pathname]);
  return <div className="route-curtain" ref={curtain} aria-hidden="true" />;
}
