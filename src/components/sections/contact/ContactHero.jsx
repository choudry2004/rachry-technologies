import ChapterMark from '@/components/animations/ChapterMark.jsx';
import MotionTitle from '@/components/animations/MotionTitle.jsx';
import { Text as UiText } from '@/components/ui';
import { copy } from '@/data/copy/contact.js';
export default function ContactHero() {
  return (
    <section className="chapter-hero editorial-chapter chapter-echo" data-stage="">
      <ChapterMark type="echo" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-4 sm:mb-6 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
          {copy.contact}
        </p>

        <MotionTitle className="mx-auto max-w-3xl tracking-tight text-ink">
          {copy.get} <span className="text-accent">{copy.inTouch}</span>
        </MotionTitle>

        <UiText className="type-body mx-auto mt-6 sm:mt-8 max-w-2xl text-muted">
          {copy.tellUsAboutABusinessProjectAsk}
        </UiText>
        <a href="#enquiry" className="chapter-jump">
          {copy.sendAnEnquiry}
        </a>
      </div>
    </section>
  );
}
