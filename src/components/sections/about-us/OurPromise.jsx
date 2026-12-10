import { Section as UiSection } from '@/components/ui';
import { copy } from '@/data/copy/about-us.js';
export default function OurPromise() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pt-4 pb-16 sm:pb-28 lg:pt-4 lg:pb-40">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl rounded-lg border border-line bg-canvas p-6 text-center sm:p-10 lg:p-16">
          <p className="type-eyebrow mb-3 sm:mb-4 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
            {copy.ourPromise}
          </p>

          <p className="type-label text-ink">{copy.buildSmarterWorkFlexiblyDeliverBetter}</p>
        </div>
      </div>
    </UiSection>
  );
}
