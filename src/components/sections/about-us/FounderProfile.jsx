import portrait from '@/assets/founder-portrait.webp';
import founderPhoto from '@/assets/profile.png';
import { Heading as UiHeading, Section as UiSection, Text as UiText } from '@/components/ui';
import { copy } from '@/data/copy/about-us.js';
export default function FounderProfile() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pt-4 pb-16 sm:pb-24 lg:pb-28">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-8 lg:px-12">
        <p className="type-eyebrow mb-4 sm:mb-6 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-accent">
          {copy.meetTheFounder2}
        </p>

        <div id="founder" className="mx-auto flex max-w-2xl scroll-mt-24 flex-col items-center">
          <img
            src={founderPhoto}
            srcSet={portrait}
            width={1254}
            height={1254}
            loading="lazy"
            decoding="async"
            alt={copy.choudryRFounderOfRachryTechnologies}
            className="h-28 w-28 rounded-full border-2 border-accent/40 object-cover shadow-lg shadow-accent/20 sm:h-32 sm:w-32"
          />

          <UiHeading className="mt-5 text-ink sm:mt-6">{copy.choudryR}</UiHeading>
          <p className="type-label mt-1 text-accent">{copy.founderRachryTechnologies}</p>
          <a
            href="https://www.linkedin.com/in/choudry-raj-9b2121268/"
            target="_blank"
            rel="noopener noreferrer"
            className="type-small mt-3 text-accent underline underline-offset-4"
          >
            {copy.connectWithChoudryOnLinkedin}
          </a>

          <UiText className="type-body mx-auto mt-4 max-w-xl sm:mt-5 text-muted">
            {copy.choudryRFoundedRachryTechnologiesWithA}
          </UiText>
          <UiText className="type-body mx-auto mt-3 max-w-xl text-muted">
            {copy.heLeadsTheCompanySTechnicalDirection}
          </UiText>
        </div>
      </div>
    </UiSection>
  );
}
