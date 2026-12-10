import { Link } from 'react-router-dom';

import {
  Card as UiCard,
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
  Text as UiText,
} from '@/components/ui';
import { SERVICES } from '@/data/copy/services-grid.js';
import { copy } from '@/data/copy/services-grid.js';
import { serviceCopy } from '@/data/home.js';

function ServicesGrid() {
  return (
    <UiSection
      id="services"
      className="editorial-section relative overflow-hidden bg-paper py-12 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:mb-5 sm:tracking-[0.3em]">
            {copy.whatWeDo}
          </p>

          <UiHeading className="tracking-tight text-ink">{copy.buildGrowLearn}</UiHeading>

          <UiText className="type-body mt-4 text-muted sm:mt-6">{serviceCopy.introduction}</UiText>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <UiCard
                data-tilt=""
                data-reveal=""
                key={service.title}
                className="group relative overflow-hidden rounded-lg border border-line bg-canvas p-6 transition-all duration-500 hover:-translate-y-2 hover:border-line hover:bg-canvas sm:rounded-lg sm:p-8"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-tint shadow-lg shadow-accent/20 transition-transform duration-500 group-hover:scale-110 sm:mb-8 sm:h-16 sm:w-16">
                  <UiIcon symbol={Icon} aria-hidden="true" className="icon-feature" />
                </div>

                <UiHeading as="h3" className="tracking-tight text-ink">
                  {service.title}
                </UiHeading>

                <p className="type-label mt-2 text-accent">{service.subtitle}</p>

                <UiText className="type-body mt-3 text-muted sm:mt-4">{service.description}</UiText>

                <Link
                  to={service.path}
                  className="type-small mt-6 flex items-center font-semibold text-muted transition-all duration-300 group-hover:text-ink sm:mt-8 sm:inline-flex"
                >
                  {service.linkLabel}
                </Link>
              </UiCard>
            );
          })}
        </div>
      </div>
    </UiSection>
  );
}

export default ServicesGrid;
