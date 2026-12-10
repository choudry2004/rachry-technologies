import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Heading as UiHeading } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { PROCESS_STEPS } from '@/data/internship.js';
export default function ProcessTimeline() {
  return (
    <Section id="process" tone="secondary">
      <SectionHeading eyebrow={copy.internshipProcess} title={copy.howTheInternshipWorks} />
      <ol className="mx-auto mt-10 max-w-2xl sm:mt-14">
        {PROCESS_STEPS.map(({ icon, title, desc }, i) => (
          <li key={title} className="relative flex gap-5 pb-8 last:pb-0">
            {i < PROCESS_STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-5 top-10 w-px -translate-x-1/2 bg-tint"
              />
            )}
            <IconBox icon={icon} className="relative z-10 h-10 w-10" />
            <div className="pt-0.5">
              <p className="type-small font-semibold text-accent">
                <span className="sr-only">{copy.step}</span>
                {String(i + 1).padStart(2, '0')}
              </p>
              <UiHeading as="h3" className="mt-0.5 text-ink">
                {title}
              </UiHeading>
              <p className="type-small mt-1 text-muted">{desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
