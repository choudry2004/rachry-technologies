import ChapterMark from '@/components/animations/ChapterMark.jsx';
import MotionTitle from '@/components/animations/MotionTitle.jsx';
import { Text as UiText } from '@/components/ui';
import { copy } from '@/data/copy/our-strategy.js';
export default function OurStrategyHero() {
  return (
    <section className="chapter-hero editorial-chapter chapter-layers" data-stage="">
      <ChapterMark type="layers" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
          {copy.whoWeAre}
        </p>

        <MotionTitle className="mx-auto max-w-3xl tracking-tight text-ink">
          {copy.our} <span className="text-accent">{copy.strategy}</span>
        </MotionTitle>

        <UiText className="type-body mx-auto mt-5 max-w-2xl text-muted sm:mt-8">
          {copy.weDevelopOurOwnProductsDeliverTechnology}
        </UiText>
        <p className="type-label mx-auto mt-4 max-w-xl italic text-accent sm:mt-6">
          {copy.buildTheRightTeamForTheRight}
        </p>
      </div>
    </section>
  );
}
