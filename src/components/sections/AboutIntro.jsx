import { ShieldCheck } from 'lucide-react';

import {
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { copy } from '@/data/copy/about-intro.js';
import { aboutCopy } from '@/data/home.js';

const VALUES = aboutCopy.focusAreas;

function AboutIntro() {
  return (
    <UiSection
      id="about"
      className="editorial-section relative overflow-hidden bg-paper py-12 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 sm:mb-8 sm:px-5 sm:py-2">
          <UiIcon symbol={ShieldCheck} aria-hidden="true" />
          <span className="type-small font-semibold text-accent">
            {copy.justdialApprovedTrustedCompany}
          </span>
        </div>

        <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
          {copy.aboutUs}
        </p>

        <UiHeading className="mx-auto max-w-6xl tracking-tight text-ink">
          {copy.technologyThatBuilds}
          <br />
          <span className="text-accent">{copy.ideasThatGrow}</span>
          <br />
          {copy.opportunitiesThatMatter}
        </UiHeading>

        <UiText className="type-body mx-auto mt-5 max-w-6xl text-muted sm:mt-8">
          {aboutCopy.introduction}
        </UiText>

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:mt-24 lg:grid-cols-3">
          {VALUES.map((value, index) => (
            <div
              data-tilt=""
              key={value.title}
              className="group relative rounded-lg border border-line bg-canvas p-6 text-center transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 hover:bg-canvas sm:rounded-lg sm:p-8"
            >
              <span className="value-badge mx-auto grid h-11 w-11 place-items-center rounded-lg transition-transform duration-500 group-hover:scale-110 sm:h-12 sm:w-12">
                {String(index + 1).padStart(2, '0')}
              </span>

              <UiHeading as="h3" className="mt-5 text-ink transition-colors duration-300 sm:mt-6">
                {value.title}
              </UiHeading>

              <UiText className="type-body mx-auto mt-3 max-w-xs text-muted">
                {value.description}
              </UiText>
            </div>
          ))}
        </div>
      </div>
    </UiSection>
  );
}

export default AboutIntro;
