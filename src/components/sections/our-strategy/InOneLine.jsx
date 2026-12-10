import { Section as UiSection } from '@/components/ui';
import { copy } from '@/data/copy/our-strategy.js';
export default function InOneLine() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pt-16 pb-16 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl rounded-lg border border-line bg-canvas p-6 text-center sm:rounded-lg sm:p-10 lg:p-16">
          <p className="type-eyebrow mb-3 uppercase tracking-[0.25em] text-accent sm:mb-4 sm:tracking-[0.3em]">
            {copy.inOneLine}
          </p>

          <p className="type-label text-ink">{copy.ourStrategyIsSimpleBringTheRight}</p>
        </div>
      </div>
    </UiSection>
  );
}
