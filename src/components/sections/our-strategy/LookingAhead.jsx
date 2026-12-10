import {
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { VISION_POINTS } from '@/data/copy/our-strategy.js';
import { copy } from '@/data/copy/our-strategy.js';
export default function LookingAhead() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pt-16 pb-16 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-40">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
            {copy.lookingAhead}
          </p>
          <UiHeading className="mx-auto max-w-2xl tracking-tight text-ink">
            {copy.ourLongTermVision}
          </UiHeading>
          <UiText className="type-body mx-auto mt-4 max-w-2xl text-muted sm:mt-6">
            {copy.strategyIsnTJustAboutHowWe}
          </UiText>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          {VISION_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="rounded-lg border border-line bg-canvas p-5 text-center sm:p-6"
              >
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-tint sm:h-10 sm:w-10">
                  <UiIcon symbol={Icon} aria-hidden="true" />
                </div>
                <UiHeading as="h3" className="mt-3 text-ink sm:mt-4">
                  {point.title}
                </UiHeading>
                <p className="type-small mt-2 text-muted">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </UiSection>
  );
}
