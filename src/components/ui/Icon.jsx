/** Render an approved Lucide symbol. A supplied label exposes a meaningful icon. */
export function Icon({ symbol: Glyph, size = 'inline', label, className = '', ...props }) {
  return (
    <Glyph
      {...props}
      className={[size === 'feature' ? 'icon-feature' : '', className].filter(Boolean).join(' ')}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    />
  );
}
