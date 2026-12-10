import { useId, useState } from 'react';
/** Labelled tab list with focus management and associated panels. */
export function Tabs({ items = [], label }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <>
      <div role="tablist" aria-label={label} className="ui-tabs">
        {items.map(({ label: name }, i) => (
          <button
            key={name}
            id={id + 'tab' + i}
            type="button"
            role="tab"
            aria-controls={id + 'panel' + i}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const keys = ['Home', 'End', 'ArrowLeft', 'ArrowRight'];
              const k = keys.indexOf(e.key);
              if (k < 0) return;
              e.preventDefault();
              const next = [
                0,
                items.length - 1,
                (i + items.length - 1) % items.length,
                (i + 1) % items.length,
              ][k];
              setActive(next);
              document.getElementById(id + 'tab' + next)?.focus();
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {items.map(({ label: name, content }, i) => (
        <div
          key={name}
          role="tabpanel"
          id={id + 'panel' + i}
          aria-labelledby={id + 'tab' + i}
          hidden={i !== active}
        >
          {content}
        </div>
      ))}
    </>
  );
}
