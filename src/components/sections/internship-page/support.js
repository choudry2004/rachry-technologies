import { scrollBehavior } from '@/components/animations/useMotionScroll.js';
export const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
