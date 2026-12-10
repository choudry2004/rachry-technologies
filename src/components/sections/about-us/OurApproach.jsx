import {
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { APPROACH_TEAM } from '@/data/copy/about-us.js';
import { copy } from '@/data/copy/about-us.js';
export default function OurApproach() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pt-16 pb-16 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-lg border border-line bg-canvas p-6 text-center sm:p-10 lg:p-14">
          <p className="type-eyebrow mb-3 sm:mb-4 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
            {copy.ourApproach}
          </p>

          <UiHeading className="mx-auto max-w-3xl tracking-tight text-ink">
            {copy.remoteFirstSoWeBringInThe}
          </UiHeading>

          <UiText className="type-body mx-auto mt-4 sm:mt-6 max-w-2xl text-muted">
            {copy.weFollowARemoteFirstApproachAllowing}
          </UiText>

          <div className="mx-auto mt-8 sm:mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
            {APPROACH_TEAM.map((member) => {
              const Icon = member.icon;
              return (
                <div
                  key={member.title}
                  className="flex items-center gap-2 sm:gap-2.5 rounded-full border border-line bg-canvas px-4 py-2 sm:px-5 sm:py-2.5"
                >
                  <UiIcon symbol={Icon} aria-hidden="true" className="shrink-0" />
                  <span className="type-small font-medium text-muted">{member.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </UiSection>
  );
}
