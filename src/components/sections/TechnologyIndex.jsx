import CardRail from '@/components/animations/CardRail.jsx';
import {
  Card as UiCard,
  Heading as UiHeading,
  Icon as UiIcon,
  Marquee as UiMarquee,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { ALL_TECH, CATEGORIES, MARQUEE_ITEMS } from '@/data/copy/technology-index.js';
import { copy } from '@/data/copy/technology-index.js';

function TechnologyIndex() {
  return (
    <UiSection
      id="technologies"
      className="editorial-section relative overflow-hidden bg-paper py-12 lg:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-6 sm:tracking-[0.3em]">
            {copy.technologies}
          </p>

          <UiHeading className="tracking-tight text-ink">
            {copy.builtWith} <span className="text-accent">{copy.modernTechnology}</span>
          </UiHeading>

          <UiText className="type-body mx-auto mt-5 max-w-2xl text-muted sm:mt-8">
            {copy.weChooseTechnologiesBasedOnYourProject}
          </UiText>
        </div>
      </div>

      <div className="marquee-mask relative mx-auto mt-10 max-w-[1500px] overflow-hidden sm:mt-16">
        <UiMarquee className="marquee-track flex w-max items-center gap-3 sm:gap-4">
          {MARQUEE_ITEMS.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              aria-hidden={i >= ALL_TECH.length || undefined}
              className="type-body whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-2 font-medium text-muted sm:px-6 sm:py-3"
            >
              {tech}
            </span>
          ))}
        </UiMarquee>
      </div>

      <div className="relative z-10 mx-auto mt-12 w-full max-w-[1500px] px-5 sm:mt-20 sm:px-8 lg:px-12">
        <CardRail label={copy.technologyCategories}>
          {CATEGORIES.map((item) => {
            const Icon = item.icon;
            return (
              <UiCard
                data-tilt=""
                key={item.category}
                className="group relative overflow-hidden rounded-lg border border-line bg-canvas p-6 text-left transition-all duration-500 hover:-translate-y-2 hover:border-line hover:bg-canvas sm:rounded-lg sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-tint shadow-lg shadow-accent/20 transition-transform duration-500 group-hover:scale-110 sm:h-14 sm:w-14">
                  <UiIcon symbol={Icon} aria-hidden="true" className="icon-feature" />
                </div>

                <UiHeading
                  as="h3"
                  className="mt-5 text-ink transition-colors duration-300 group-hover:text-accent sm:mt-6"
                >
                  {item.category}
                </UiHeading>

                <UiText className="type-body mt-2 text-muted sm:mt-3">{item.description}</UiText>
              </UiCard>
            );
          })}
        </CardRail>
      </div>
    </UiSection>
  );
}

export default TechnologyIndex;
