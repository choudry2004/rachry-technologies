import './rail.css';

import { useEffect, useId, useRef, useState } from 'react';

import { interfaceCopy } from '@/data/interface.js';

// A native horizontal scroll area keeps touch, trackpad and keyboard input intact.
export default function CardRail({ label, children }) {
  const rail = useRef(null);
  const id = useId();
  const [ends, setEnds] = useState({ start: true, end: false });
  function sync() {
    const node = rail.current;
    const start = node.scrollLeft < 2;
    const end = node.scrollLeft + node.clientWidth >= node.scrollWidth - 2;
    setEnds((old) => (old.start === start && old.end === end ? old : { start, end }));
  }
  useEffect(() => {
    const observer = new ResizeObserver(sync);
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);
  function move(direction) {
    const node = rail.current;
    const first = node.firstElementChild;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(node).columnGap);
    node.scrollBy({ left: direction * step, behavior: 'auto' });
  }
  return (
    <div className="card-rail">
      <div className="rail-controls">
        <button
          type="button"
          aria-label={interfaceCopy.previous + ' ' + label}
          aria-controls={id}
          disabled={ends.start}
          onClick={() => move(-1)}
        >
          {interfaceCopy.previous}
        </button>
        <button
          type="button"
          aria-label={interfaceCopy.next + ' ' + label}
          aria-controls={id}
          disabled={ends.end}
          onClick={() => move(1)}
        >
          {interfaceCopy.next}
        </button>
      </div>
      <div
        ref={rail}
        id={id}
        className="rail-track"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={sync}
      >
        {children}
      </div>
    </div>
  );
}
