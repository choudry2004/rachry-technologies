import { Children, isValidElement } from 'react';
/** Preserve authored line breaks and allow each masked line to wrap on small screens. */
export default function MotionTitle({ children, className = '' }) {
  const lines = [[]];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === 'br') lines.push([]);
    else lines.at(-1).push(child);
  });
  return (
    <h1 className={'motion-title ' + className}>
      {lines.map((line, index) => (
        <span className="title-line" key={index}>
          <span style={{ '--order': index }}>{Children.toArray(line)}</span>
          {index < lines.length - 1 && ' '}
        </span>
      ))}
    </h1>
  );
}
