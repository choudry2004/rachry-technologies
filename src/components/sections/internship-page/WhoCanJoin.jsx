import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Heading as UiHeading } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { WHO_CAN_JOIN } from '@/data/internship.js';
export default function WhoCanJoin() {
  return (
    <Section id="program" tone="secondary">
      <SectionHeading
        eyebrow={copy.whoCanJoin}
        title={copy.startFromTheBasicsGrowIntoReal}
        subtitle={copy.thisProgramIsBuiltToBeBeginner}
      />
      <ul className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-14">
        {WHO_CAN_JOIN.map(({ icon, label, desc }) => (
          <li
            key={label}
            className="flex w-full items-start gap-4 rounded-lg border border-line bg-canvas p-5 transition duration-300 hover:-translate-y-1 hover:border-line sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(25%_-_0.75rem)] lg:flex-col"
          >
            <IconBox icon={icon} />
            <div>
              <UiHeading as="h3" className="text-ink">
                {label}
              </UiHeading>
              <p className="type-small mt-1 text-muted">{desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
