/** Decorative cursor surfaces controlled by the shared fine-pointer runtime. */
export function CustomCursor() {
  return (
    <>
      <div className="pointer-ring">
        <span />
      </div>
      <div className="pointer-dot" />
    </>
  );
}
