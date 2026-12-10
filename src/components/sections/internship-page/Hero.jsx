import { Check } from 'lucide-react';

import CountReel from '@/components/animations/CountReel.jsx';
import MotionTitle from '@/components/animations/MotionTitle.jsx';
import PriceTag from '@/components/sections/internship-page/PriceTag.jsx';
import { Icon as UiIcon, Text as UiText } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { DOMAINS, HERO_TRUST_POINTS } from '@/data/internship.js';
import { APPLICATIONS_STATUS, PROGRAM_NAME } from '@/features/internship/config.js';
import PrimaryButton from '@/features/internship/PrimaryButton.jsx';
export default function Hero({ onApply, onExplore }) {
  return (
    <section className="program-chapter" data-stage="">
      <div className="program-stat">
        <div>
          <CountReel value={DOMAINS.length} />
          <span>{copy.internshipDomains}</span>
        </div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-5 uppercase tracking-[0.2em] text-accent sm:mb-6 sm:tracking-[0.3em]">
          {PROGRAM_NAME}
        </p>

        <MotionTitle className="tracking-tight text-ink">
          {copy.buildSkills}
          <br />
          {copy.buildProjects}
          <br />
          <span className="text-accent">{copy.buildYourCareer}</span>
        </MotionTitle>

        <UiText className="type-body mx-auto mt-6 max-w-2xl text-muted sm:mt-8">
          {APPLICATIONS_STATUS}
          {copy.aPracticalVirtualInternshipProgramDesignedFor}
        </UiText>

        <div className="mx-auto mt-8 inline-flex flex-col items-center rounded-lg border border-line bg-canvas px-8 py-5 sm:mt-10 sm:px-10 sm:py-6">
          <PriceTag />
        </div>

        <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
          <PrimaryButton onClick={onApply}>{copy.applyForInternship}</PrimaryButton>
          <button
            type="button"
            onClick={onExplore}
            className="type-control inline-flex w-full items-center justify-center rounded-full border border-line px-7 py-3.5 text-muted transition hover:border-line hover:bg-canvas sm:w-auto"
          >
            {copy.exploreProgram}
          </button>
        </div>

        <ul className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-x-6 gap-y-3 text-left min-[420px]:grid-cols-2 sm:mt-12 sm:grid-cols-3">
          {HERO_TRUST_POINTS.map((point) => (
            <li key={point} className="type-small flex items-center gap-2 text-muted">
              <UiIcon symbol={Check} className="shrink-0" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
