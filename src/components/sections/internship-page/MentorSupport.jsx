import { Check } from 'lucide-react';

import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Heading as UiHeading, Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { DOMAIN_NAMES, MENTOR_ITEMS } from '@/data/internship.js';
export default function MentorSupport() {
  return (
    <Section id="mentors" tone="secondary" glow="purple">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="lg:col-span-2">
          <SectionHeading
            align="left"
            eyebrow={copy.mentorSupport}
            title={copy.mentorSupportAcrossEveryDomain}
            subtitle={copy.youAreGuidedThroughoutTheInternshipNot}
          />
          <ul className="mt-6 space-y-2.5 sm:mt-8">
            {DOMAIN_NAMES.map((name) => (
              <li key={name} className="type-small flex items-center gap-2.5 text-muted">
                <UiIcon symbol={Check} className="shrink-0" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3">
          {MENTOR_ITEMS.map(({ icon, title, desc }) => (
            <li key={title} className="rounded-lg border border-line bg-canvas p-5">
              <IconBox icon={icon} className="h-9 w-9" />
              <UiHeading as="h3" className="mt-3 text-ink">
                {title}
              </UiHeading>
              <p className="type-small mt-1.5 text-muted">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
