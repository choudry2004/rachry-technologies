/** Native disclosure with keyboard support and a plus/minus state mark. */
export function Accordion({ title, children, className = '', ...props }) {
  return (
    <details className={className} {...props}>
      <summary>{title}</summary>
      {children}
    </details>
  );
}
