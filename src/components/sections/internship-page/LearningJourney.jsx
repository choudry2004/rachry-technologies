import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Heading as UiHeading } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { JOURNEY_STEPS } from '@/data/internship.js';
export default function LearningJourney() {
  return (
    <Section id="journey" glow="blue">
      <SectionHeading
        eyebrow={copy.yourLearningJourney}
        title={copy.learnFromBasicsToPracticalProjects}
        subtitle={copy.beginWithTheFundamentalsAndGraduallyMove}
      />
      <ol className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
        {JOURNEY_STEPS.map(({ icon, title, desc }, i) => (
          <li key={title} className="rounded-lg border border-line bg-canvas p-6">
            <div className="flex items-center justify-between">
              <IconBox icon={icon} />
              <span className="type-subheading font-bold text-muted" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <UiHeading as="h3" className="mt-4 text-ink">
              <span className="sr-only">
                {copy.step}
                {i + 1}:{' '}
              </span>
              {title}
            </UiHeading>
            <p className="type-small mt-2 text-muted">{desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
