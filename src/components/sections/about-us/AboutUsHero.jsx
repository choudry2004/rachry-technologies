import { BadgeCheck } from 'lucide-react';

import justDial from '@/assets/justdial-seeklogo.png';
import ChapterMark from '@/components/animations/ChapterMark.jsx';
import MotionTitle from '@/components/animations/MotionTitle.jsx';
import { Icon as UiIcon, Text as UiText } from '@/components/ui';
import { company } from '@/data/company.js';
import { copy } from '@/data/copy/about-us.js';
export default function AboutUsHero() {
  return (
    <section className="chapter-hero editorial-chapter chapter-identity" data-stage="">
      <ChapterMark type="identity" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-4 sm:mb-6 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
          {copy.whoWeAre}
        </p>

        <MotionTitle className="mx-auto max-w-4xl tracking-tight text-ink">
          {copy.technologyThatBuilds}
          <br />
          <span className="text-accent">{copy.ideasThatGrow}</span>
          <br />
          {copy.opportunitiesThatMatter}
        </MotionTitle>

        <UiText className="type-body mx-auto mt-6 sm:mt-8 max-w-2xl text-muted">
          {company.introduction}
        </UiText>
        <UiText className="type-body mx-auto mt-4 max-w-2xl text-muted">
          {copy.ourInteractiveWebProductsAndAptitudeLearning}
        </UiText>

        <p className="type-small mx-auto mt-5 max-w-2xl text-muted">
          {copy.completedWebsiteProject}
          <a
            className="text-accent underline"
            href="https://www.susmithabeautyparlour.site/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.susmithaBeautyParlour}
          </a>
          .
        </p>
        <a className="chapter-jump" href="#founder">
          {copy.meetTheFounder}
        </a>

        <div className="mx-auto mt-6 sm:mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-full border border-line bg-canvas px-4 py-2 sm:px-5 sm:py-2.5">
          <img
            src={justDial}
            width={2000}
            height={514}
            alt={copy.justdial}
            className="h-4 w-auto object-contain sm:h-5"
          />
          <span className="h-4 w-px bg-tint" />
          <UiIcon symbol={BadgeCheck} aria-hidden="true" className="shrink-0" />
          <span className="type-small font-medium text-muted">
            {copy.verifiedTrustedOnJustdial}
          </span>
        </div>
      </div>
    </section>
  );
}
