import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Heading as UiHeading } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { DOMAINS } from '@/data/internship.js';
export default function PracticalProject() {
  return (
    <Section id="project">
      <SectionHeading
        eyebrow={copy.practicalProjectExperience}
        title={copy.donTJustLearnBuild}
        subtitle={copy.youWillCompleteAPracticalProjectRelated}
      />
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
        {DOMAINS.map(({ icon, name, project }) => (
          <li
            key={name}
            className="flex items-start gap-4 rounded-lg border border-line bg-gradient-to-br from-white/[0.04] to-transparent p-6"
          >
            <IconBox icon={icon} className="h-11 w-11" />
            <div>
              <UiHeading as="h3" className="type-eyebrow uppercase tracking-wider text-accent">
                {name}
              </UiHeading>
              <p className="type-label mt-1.5 text-ink">{project}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
