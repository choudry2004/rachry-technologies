import {
  Card as UiCard,
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { REASONS } from '@/data/copy/why-us.js';
import { copy } from '@/data/copy/why-us.js';

function WhyUs() {
  return (
    <UiSection
      id="why-rachry"
      className="editorial-section relative overflow-hidden bg-paper py-14 sm:py-20 lg:py-40"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
            {copy.whyRachry}
          </p>

          <UiHeading className="tracking-tight text-ink">
            {copy.onePlaceTo} <span className="text-accent">{copy.buildGrowAndLearn}</span>
          </UiHeading>

          <UiText className="type-body mx-auto mt-5 max-w-2xl text-muted sm:mt-8">
            {copy.ourWorkSpansOwnProductDevelopmentBusiness}
          </UiText>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <UiCard
                data-tilt=""
                key={reason.title}
                className="group relative overflow-hidden rounded-lg border border-line bg-canvas p-6 text-left transition-all duration-500 hover:-translate-y-2 hover:border-line hover:bg-canvas sm:rounded-lg sm:p-8 lg:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-tint shadow-lg shadow-accent/20 transition-transform duration-500 group-hover:scale-110 sm:h-14 sm:w-14">
                  <UiIcon symbol={Icon} aria-hidden="true" className="icon-feature" />
                </div>

                <UiHeading
                  as="h3"
                  className="mt-5 text-ink transition-colors duration-300 group-hover:text-accent sm:mt-6"
                >
                  {reason.title}
                </UiHeading>

                <UiText className="type-body mt-3 text-muted sm:mt-4">{reason.description}</UiText>
              </UiCard>
            );
          })}
        </div>
      </div>
    </UiSection>
  );
}

export default WhyUs;
