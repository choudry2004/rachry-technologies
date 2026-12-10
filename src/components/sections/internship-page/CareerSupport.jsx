import { Check, ShieldCheck } from 'lucide-react';

import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { CAREER_FACTORS, CAREER_ITEMS } from '@/data/internship.js';
export default function CareerSupport() {
  return (
    <Section id="career">
      <div className="rounded-lg border border-line bg-gradient-to-br from-accent/10 via-transparent to-accent/10 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow={copy.careerHiringSupport}
              title={copy.performLearnGetConsidered}
              subtitle={copy.topPerformingInternsMayReceiveCareerOpportunities}
            />
            <ul className="mt-4 space-y-2">
              {CAREER_FACTORS.map((factor) => (
                <li key={factor} className="type-small flex items-center gap-2.5 text-muted">
                  <UiIcon symbol={Check} className="shrink-0" aria-hidden="true" />
                  {factor}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/[0.05] p-4 sm:mt-8">
              <UiIcon symbol={ShieldCheck} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="type-small text-muted">{copy.topPerformingInternsMayBeConsideredFor}</p>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-3 self-start min-[420px]:grid-cols-2">
            {CAREER_ITEMS.map(({ icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3.5"
              >
                <IconBox icon={icon} className="h-9 w-9" />
                <span className="type-small font-medium text-muted">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
