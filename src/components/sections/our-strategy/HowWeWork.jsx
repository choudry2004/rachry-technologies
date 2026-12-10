import {
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { STRATEGY_POINTS } from '@/data/copy/our-strategy.js';
import { copy } from '@/data/copy/our-strategy.js';
export default function HowWeWork() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper py-16 sm:py-28 lg:py-32">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
            {copy.howWeWork}
          </p>
          <UiHeading className="mx-auto max-w-2xl tracking-tight text-ink">
            {copy.rachrySStrategyDoesnTDependOn}
          </UiHeading>
          <UiText className="type-body mx-auto mt-4 max-w-2xl text-muted sm:mt-6">
            {copy.weUseARemoteFirstModelTo}
          </UiText>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {STRATEGY_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div key={point.title} className="rounded-lg border border-line bg-canvas p-5 sm:p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-tint sm:h-10 sm:w-10">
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
