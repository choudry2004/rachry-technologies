import { Heading as UiHeading, Icon as UiIcon, Text as UiText } from '@/components/ui';
import { PILLARS } from '@/data/copy/our-strategy.js';
import { copy } from '@/data/copy/our-strategy.js';
export default function StrategyStory() {
  return (
    <section className="strategy-story relative overflow-hidden bg-paper pt-16 pb-16 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="type-eyebrow mb-3 uppercase tracking-[0.25em] text-accent sm:mb-4 sm:tracking-[0.3em]">
            {copy.ourFoundation}
          </p>
          <UiHeading className="tracking-tight text-ink">
            {copy.everythingWeDoRestsOnThreePillars}
          </UiHeading>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                data-tilt=""
                key={pillar.title}
                className="rounded-lg border border-line bg-canvas p-6 text-center sm:rounded-lg sm:p-8"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-tint sm:h-12 sm:w-12 sm:rounded-lg">
                  <UiIcon symbol={Icon} aria-hidden="true" className="icon-feature" />
                </div>
                <UiHeading as="h3" className="mt-4 text-accent sm:mt-5">
                  {pillar.title}
                </UiHeading>
                <UiText className="type-body mt-2 text-muted sm:mt-3">{pillar.description}</UiText>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
