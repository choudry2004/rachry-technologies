import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Heading as UiHeading } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { BENEFIT_CARDS } from '@/data/internship.js';
export default function ProgramBenefits() {
  return (
    <Section id="benefits" tone="secondary">
      <SectionHeading eyebrow={copy.programBenefits} title={copy.everythingBuiltAroundYourGrowth} />
      <ul className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFIT_CARDS.map(({ icon, title, desc }) => (
          <li
            key={title}
            className="rounded-lg border border-line bg-canvas p-6 transition duration-300 hover:-translate-y-1 hover:border-line"
          >
            <IconBox icon={icon} />
            <UiHeading as="h3" className="mt-4 text-ink">
              {title}
            </UiHeading>
            <p className="type-small mt-2 text-muted">{desc}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
