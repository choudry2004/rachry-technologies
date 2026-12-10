import { Heading as UiHeading, Section as UiSection } from '@/components/ui';
import { WHY_RACHRY } from '@/data/copy/about-us.js';
import { copy } from '@/data/copy/about-us.js';
export default function WhyRachry() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pt-16 pb-16 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-40">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-4 sm:mb-6 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
          {copy.whyRachry}
        </p>
        <UiHeading className="mx-auto max-w-2xl tracking-tight text-ink">
          {copy.greatPeopleStrongCollaborationTheRightTechnology}
        </UiHeading>

        <div className="mx-auto mt-10 sm:mt-16 grid max-w-6xl gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_RACHRY.map((value, index) => (
            <div
              key={value.title}
              className="group relative rounded-lg border border-line bg-canvas p-6 text-center transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 hover:bg-canvas sm:p-8"
            >
              <span className="value-badge mx-auto grid h-11 w-11 place-items-center rounded-lg transition-transform duration-500 group-hover:scale-110 sm:h-12 sm:w-12">
                {String(index + 1).padStart(2, '0')}
              </span>

              <UiHeading
                as="h3"
                className="mt-5 sm:mt-6 text-ink transition-colors duration-300 group-hover:text-accent"
              >
                {value.title}
              </UiHeading>

              <p className="type-small mx-auto mt-3 max-w-xs text-muted">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </UiSection>
  );
}
