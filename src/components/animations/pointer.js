const clamp = (n, limit = 1) => Math.max(-limit, Math.min(limit, n));
const cards = '[data-tilt],[data-spotlight]';
const magnets =
  '[data-magnetic]:not(:disabled), button:not(:disabled,[data-sculpture-control]), a.studio-button, a.studio-link, a.rounded-full, footer a.w-fit, nav a.w-fit';

export function mountPointer(layer) {
  const ring = layer.querySelector('.pointer-ring');
  const dot = layer.querySelector('.pointer-dot');
  const label = ring.firstElementChild;
  const root = document.documentElement;
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  let x = 0,
    y = 0,
    trailX = 0,
    trailY = 0,
    frame = 0;
  let dirty = false;
  let visible = false,
    hit = null,
    card,
    magnet,
    stage;
  const cleanup = (node, keys) => keys.forEach((key) => node?.style.removeProperty(key));
  function clear() {
    cleanup(card, ['--rx', '--ry', '--gx', '--gy']);
    cleanup(magnet, ['translate']);
    cleanup(stage, ['--scene-x', '--scene-y', '--lean']);
    card = magnet = stage = null;
  }
  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    visible = false;
    root.removeAttribute('data-pointer');
    clear();
  }
  function draw() {
    frame = 0;
    if (dirty) {
      updateTarget();
      dirty = false;
    }
    trailX += (x - trailX) * 0.22;
    trailY += (y - trailY) * 0.22;
    dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    ring.style.transform = 'translate3d(' + trailX + 'px,' + trailY + 'px,0)';
    if (Math.abs(trailX - x) + Math.abs(trailY - y) > 0.25) frame = requestAnimationFrame(draw);
  }
  function move(event) {
    if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return hide();
    x = event.clientX;
    y = event.clientY;
    hit = event.target;
    if (!visible) {
      trailX = x;
      trailY = y;
      visible = true;
    }
    dirty = true;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function updateTarget() {
    root.dataset.pointer = hit.closest('input,textarea,select,[contenteditable]')
      ? 'native'
      : 'active';
    const action = hit.closest('a,button,[data-cursor]');
    const mode = action
      ? action.dataset.cursor ||
        (action.matches('[type=submit]') ? 'Send' : action.matches('button') ? 'Open' : 'View')
      : hit.closest('.sculpture')
        ? 'Explore'
        : hit.closest('img')
          ? 'View'
          : hit.closest('p,h1,h2,h3,label')
            ? 'text'
            : '';
    ring.dataset.mode = mode;
    label.textContent = mode === 'text' ? '' : mode;
    const nextCard = hit.closest(cards);
    const nextMagnet = hit.closest(magnets);
    const nextStage = hit.closest('[data-stage]');
    if (nextCard !== card) cleanup(card, ['--rx', '--ry', '--gx', '--gy']);
    if (nextMagnet !== magnet) cleanup(magnet, ['translate']);
    if (nextStage !== stage) cleanup(stage, ['--scene-x', '--scene-y', '--lean']);
    card = nextCard;
    magnet = nextMagnet;
    stage = nextStage;
    if (card) {
      const box = card.getBoundingClientRect();
      const u = x - box.left,
        v = y - box.top;
      card.style.setProperty('--rx', clamp(0.5 - v / box.height) * 6 + 'deg');
      card.style.setProperty('--ry', clamp(u / box.width - 0.5) * 8 + 'deg');
      card.style.setProperty('--gx', u + 'px');
      card.style.setProperty('--gy', v + 'px');
    }
    if (magnet) {
      const box = magnet.getBoundingClientRect();
      magnet.style.translate =
        clamp((x - box.left - box.width / 2) * 0.09, 5) +
        'px ' +
        clamp((y - box.top - box.height / 2) * 0.16, 4) +
        'px';
    }
    if (stage) {
      const u = clamp((x / innerWidth) * 2 - 1),
        v = clamp((y / innerHeight) * 2 - 1);
      stage.style.setProperty('--scene-x', u * 14 + 'px');
      stage.style.setProperty('--scene-y', v * 10 + 'px');
      stage.style.setProperty('--lean', u * 4 + 'deg');
    }
  }
  function ripple(event) {
    if (!event.detail || !event.target.closest?.('a,button,summary')) return;
    const pulse = document.createElement('i');
    pulse.className = 'pointer-pulse';
    pulse.style.left = event.clientX + 'px';
    pulse.style.top = event.clientY + 'px';
    layer.append(pulse);
    pulse.addEventListener('animationend', () => pulse.remove(), { once: true });
  }
  document.addEventListener('pointermove', move, options);
  document.documentElement.addEventListener('pointerleave', hide, options);
  document.addEventListener('click', ripple, options);
  document.addEventListener('keydown', hide, options);
  window.addEventListener('blur', hide, options);
  window.addEventListener('studio:navigate', hide, options);
  return () => {
    hide();
    listeners.abort();
    layer.querySelectorAll('.pointer-pulse').forEach((node) => node.remove());
  };
}
