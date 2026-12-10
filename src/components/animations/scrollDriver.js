import 'lenis/dist/lenis.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Loaded only for a fine pointer with motion enabled. One clock drives both libraries.
export function createScrollDriver() {
  const lenis = new Lenis({
    duration: 0.87,
    smoothWheel: true,
    prevent: (node) =>
      !!node.closest('#mobile-navigation,textarea,select,[role="dialog"],[data-lenis-prevent]'),
  });
  const tick = (seconds) => lenis.raf(seconds * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  let stage, trigger;
  return {
    scan(nextStage) {
      if (stage === nextStage) return;
      trigger?.kill();
      stage = nextStage;
      if (stage)
        trigger = ScrollTrigger.create({
          trigger: stage,
          start: 'top top',
          end: 'bottom top',
          onUpdate: (self) => stage.style.setProperty('--scroll-depth', self.progress * 35 + 'px'),
        });
      ScrollTrigger.refresh();
    },
    navigate() {
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    },
    destroy() {
      gsap.ticker.remove(tick);
      trigger?.kill();
      stage?.style.removeProperty('--scroll-depth');
      lenis.destroy();
    },
  };
}
