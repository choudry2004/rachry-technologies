import { Link } from 'react-router-dom';

import {
  Button as UiButton,
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { CONTACT_OPTIONS } from '@/data/copy/cta-band.js';
import { copy } from '@/data/copy/cta-band.js';

function CtaBand() {
  return (
    <UiSection
      id="contact"
      className="editorial-section relative overflow-hidden bg-paper py-10 sm:py-8 lg:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-lg border border-line bg-canvas px-6 py-12 text-center backdrop-blur-sm sm:rounded-lg sm:px-12 sm:py-20 lg:px-20 lg:py-28">
          <div className="pointer-events-none absolute inset-0 rounded-lg border border-accent/10 sm:rounded-lg" />

          <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
            {copy.letSBuild}
          </p>

          <UiHeading className="mx-auto max-w-4xl tracking-tight text-ink">
            {copy.haveAnIdea} <span className="text-accent">{copy.letSBuildIt}</span>
          </UiHeading>

          <UiText className="type-body mx-auto mt-5 max-w-2xl text-muted sm:mt-8">
            {copy.tellUsWhatYouWantToBuild}
          </UiText>

          <div className="mt-8 sm:mt-10">
            <UiButton
              as={Link}
              to="/contact"
              className="type-control inline-flex w-fit items-center gap-2 rounded-full bg-tint px-5 py-2.5 text-ink transition-all duration-300 hover:scale-105 sm:px-6 sm:py-3"
            >
              {copy.bookAFreeConsultation}
            </UiButton>
          </div>

          <p className="type-small mt-5 text-muted sm:mt-6">
            {copy.noCommitmentJustAConversationAboutYour}
          </p>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 border-t border-line pt-8 sm:mt-16 sm:grid-cols-3 sm:pt-12">
            {CONTACT_OPTIONS.map((option) => {
              const Icon = option.icon;
              return (
                <a
                  key={option.label}
                  href={option.href}
                  className="group flex flex-col items-center gap-3 rounded-lg border border-line bg-canvas px-4 py-5 transition-all duration-300 hover:border-line hover:bg-canvas sm:px-6 sm:py-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tint transition-transform duration-300 group-hover:scale-110">
                    <UiIcon symbol={Icon} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="type-eyebrow uppercase tracking-wider text-muted">
                      {option.label}
                    </p>
                    <p className="type-label mt-1 text-muted break-words">{option.value}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </UiSection>
  );
}

export default CtaBand;
