import {
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { INTERNSHIP_HIGHLIGHTS } from '@/data/copy/student-zone.js';
import { copy } from '@/data/copy/student-zone.js';
export default function InternshipProgram() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper py-16 sm:py-24 lg:py-32">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="type-eyebrow mb-4 sm:mb-6 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
            {copy.internshipProgram}
          </p>
          <UiHeading className="mx-auto max-w-2xl tracking-tight text-ink">
            {copy.learnByBuildingNotJustWatching}
          </UiHeading>
          <UiText className="type-body mx-auto mt-4 sm:mt-6 max-w-2xl text-muted">
            {copy.everyInternGetsHandsOnTimeOn}
          </UiText>
        </div>

        <div className="mx-auto mt-10 sm:mt-16 grid max-w-5xl gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-3">
          {INTERNSHIP_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-lg border border-line bg-canvas p-5 sm:p-6">
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-tint">
                  <UiIcon symbol={Icon} aria-hidden="true" />
                </div>
                <UiHeading as="h3" className="mt-3 sm:mt-4 text-ink">
                  {item.title}
                </UiHeading>
                <p className="type-small mt-2 text-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </UiSection>
  );
}
