import { Heading as UiHeading, Section as UiSection } from '@/components/ui';
import { PLATFORMS } from '@/data/copy/software-it.js';
import { copy } from '@/data/copy/software-it.js';
export default function PlatformsWeUse() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pb-16 sm:pb-24 lg:pb-40">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-4 sm:mb-6 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
          {copy.platformsWeUse}
        </p>

        <UiHeading className="mx-auto max-w-2xl tracking-tight text-ink">
          {copy.builtOnToolsTrustedByDevelopersWorldwide}
        </UiHeading>

        <div className="mx-auto mt-8 sm:mt-12 flex max-w-4xl flex-wrap justify-center gap-2 sm:gap-3">
          {PLATFORMS.map((platform) => (
            <span
              key={platform}
              className="type-body rounded-full border border-line bg-canvas px-4 py-2 sm:px-6 sm:py-3 font-medium text-muted transition-all duration-300 hover:border-accent/30 hover:bg-canvas"
            >
              {platform}
            </span>
          ))}
        </div>
      </div>
    </UiSection>
  );
}
