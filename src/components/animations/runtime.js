import { mountPointer } from './pointer.js';

export function mountMotion(layer) {
  const main = document.querySelector('#main-content');
  const bar = layer.querySelector('.reading-progress');
  const root = document.documentElement;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const abort = new AbortController();
  let driver,
    removePointer,
    version = 0,
    frame = 0,
    scanFrame = 0,
    lastY = scrollY;

  const seen = new WeakSet();
  const running = new Set();

  async function inputMode() {
    const current = ++version;
    removePointer?.();
    driver?.destroy();
    driver = null;
    if (fine.matches) {
      removePointer = mountPointer(layer);
      const { createScrollDriver } = await import('./scrollDriver.js');
      if (current !== version) return;
      driver = createScrollDriver();
      driver.scan(main.querySelector('[data-stage]'));
    }
  }

  // Below-the-fold content is visible in server HTML, including on script failure.
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        reveal.unobserve(target);
        const isImage = target.matches('img');
        if (!target.isConnected) return;
        const sibling = Array.prototype.indexOf.call(target.parentElement.children, target);
        const animation = target.animate(
          [
            {
              opacity: 0.25,
              transform: isImage ? 'scale(.96) translateY(12px)' : 'translateY(22px)',
            },
            { opacity: 1, transform: isImage ? 'scale(1) translateY(0)' : 'translateY(0)' },
          ],
          {
            duration: 620,
            delay: Math.min(sibling, 3) * 44,
            easing: 'cubic-bezier(.18,.75,.22,1)',
            fill: 'backwards',
          },
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
      });
    },
    { threshold: 0.06 },
  );
  function scan() {
    scanFrame = 0;
    driver?.scan(main.querySelector('[data-stage]'));
    main
      .querySelectorAll('h2,[data-reveal],[data-tilt],#founder img,.count-reel')
      .forEach((node) => {
        if (seen.has(node)) return;
        seen.add(node);
        if (node.matches('.count-reel')) count.observe(node);
        else if (node.getBoundingClientRect().top > innerHeight * 0.88) reveal.observe(node);
      });

    updateScroll();
  }
  const count = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('count-run');
        count.unobserve(target);
      }
    }),
  );
  function updateScroll() {
    frame = 0;
    const height = root.scrollHeight - innerHeight;
    bar.style.transform =
      'scaleX(' + (height ? Math.max(0, Math.min(1, scrollY / height)) : 0) + ')';
    if (Math.abs(scrollY - lastY) > 6 || scrollY < 100) {
      root.toggleAttribute('data-nav-away', scrollY > 120 && scrollY > lastY);
      lastY = scrollY;
    }
  }
  const queueScroll = () => {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  };
  const queueScan = () => {
    if (!scanFrame) scanFrame = requestAnimationFrame(scan);
  };
  const mutations = new MutationObserver(queueScan);
  mutations.observe(main, { childList: true, subtree: true });
  const onNavigate = () => {
    driver?.navigate();
    queueScan();
  };
  inputMode();
  fine.addEventListener('change', inputMode, { signal: abort.signal });
  window.addEventListener('studio:navigate', onNavigate, { signal: abort.signal });
  window.addEventListener('scroll', queueScroll, { passive: true, signal: abort.signal });
  window.addEventListener('resize', queueScroll, { passive: true, signal: abort.signal });
  scan();
  return () => {
    abort.abort();
    mutations.disconnect();
    reveal.disconnect();
    count.disconnect();
    cancelAnimationFrame(frame);
    cancelAnimationFrame(scanFrame);
    running.forEach((animation) => animation.cancel());
    version++;
    driver?.destroy();
    removePointer?.();
    root.removeAttribute('data-nav-away');
    bar.style.removeProperty('transform');
  };
}
