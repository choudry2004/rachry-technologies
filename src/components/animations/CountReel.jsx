export default function CountReel({ value }) {
  return (
    <span className="count-reel">
      <span className="sr-only">{value}</span>
      {String(value)
        .split('')
        .map((digit, i) => (
          <span className="count-window" aria-hidden="true" key={i}>
            <span className="count-strip" style={{ '--digit': Number(digit) }}>
              {Array.from({ length: Number(digit) + 1 }, (_, n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
    </span>
  );
}
