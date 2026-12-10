import { useRef } from 'react';

import bloom from '@/assets/sculptures/bloom.webp';
import circuit from '@/assets/sculptures/circuit.webp';
import knot from '@/assets/sculptures/knot.webp';
import relay from '@/assets/sculptures/relay.webp';
import signal from '@/assets/sculptures/signal.webp';

const smallFiles = import.meta.glob('../../assets/sculptures/*-small.webp', {
  eager: true,
  import: 'default',
});
const artwork = { knot, circuit, bloom, signal, relay };

// The mesh is lit and rendered offline. The browser composites a single WebP.
export default function Sculpture({ form = 'knot' }) {
  const sculpture = useRef(null);
  const angle = useRef(0);
  const drag = useRef(null);
  const skipClick = useRef(false);
  function rotate(value) {
    angle.current = value;
    sculpture.current.style.setProperty('--object-angle', value + 'deg');
  }
  function start(event) {
    skipClick.current = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag.current = { x: event.clientX, initial: angle.current };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if (!drag.current) return;
    const distance = event.clientX - drag.current.x;
    if (Math.abs(distance) > 3) skipClick.current = true;
    rotate(drag.current.initial + distance * 0.24);
  }
  return (
    <div ref={sculpture} className={'sculpture sculpture-' + form} data-sculpture="">
      <button
        type="button"
        className="sculpture-control"
        data-sculpture-control=""
        data-cursor="Drag"
        aria-label={'Rotate the ' + form + ' sculpture'}
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onClick={(event) => {
          if (!event.detail || !skipClick.current) rotate(angle.current + 25);
        }}
      />
      <div className="sculpture-halo" />
      <div className="sculpture-orbit" />
      <div className="sculpture-depth">
        <div className="sculpture-float">
          <img
            src={artwork[form]}
            srcSet={
              smallFiles['../../assets/sculptures/' + form + '-small.webp'] +
              ' 420w, ' +
              artwork[form] +
              ' 920w'
            }
            sizes="(max-width: 639px) 55vw, (max-width: 1200px) 40vw, 600px"
            fetchPriority="high"
            alt=""
            width="920"
            height="920"
            decoding="async"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
}
