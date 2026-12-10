import { Link } from 'react-router-dom';

import ChapterMark from '@/components/animations/ChapterMark.jsx';
import MotionTitle from '@/components/animations/MotionTitle.jsx';
import { copy } from '@/data/copy/not-found.js';
export default function NotFoundHero() {
  return (
    <section className="missing-chapter" data-stage="">
      <ChapterMark type="break" />
      <div className="missing-copy">
        <p className="text-accent">{copy.item404PageNotFound}</p>
        <MotionTitle className="my-6">{copy.letSGetYouBackOnTrack}</MotionTitle>
        <p className="mb-8 text-muted">{copy.thisPageMayHaveMovedOrThe}</p>
        <Link to="/" className="primary-action w-fit">
          {copy.backToHome}
        </Link>
      </div>
    </section>
  );
}
