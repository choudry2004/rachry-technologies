// CSS-built studies for the editorial pages. All motion is on decorative layers.
export default function ChapterMark({ type }) {
  return (
    <div className={'chapter-mark mark-' + type} aria-hidden="true">
      <div className="mark-float">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
