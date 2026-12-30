import { Target, Users } from 'lucide-react';
import { useState } from 'react';

import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { scrollToId } from '@/components/sections/internship-page/support.js';
import { Heading as UiHeading, Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { DOMAINS } from '@/data/internship.js';
export default function Domains({ selectedDomain, onSelectDomain }) {
  const [filter, setFilter] = useState('');
  const matches = DOMAINS.filter((d) =>
    [d.name, ...d.skills].join(' ').toLowerCase().includes(filter.trim().toLowerCase()),
  );
  return (
    <Section id="domains">
      <SectionHeading
        eyebrow={copy.domains}
        title={copy.chooseYourDomain}
        subtitle={copy.domainAvailability}
      />
      <div className="mx-auto mt-8 max-w-xl">
        <label htmlFor="domain-filter" className="type-label">
          Find a domain or skill
        </label>
        <input
          id="domain-filter"
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Try Python, Excel or design"
          className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3"
        />
        <p role="status" className="type-small mt-2 text-muted">
          {matches.length} of {DOMAINS.length} domains
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 md:gap-6">
        {matches.map((domain) => {
          const isSelected = selectedDomain === domain.name;
          return (
            <article
              key={domain.name}
              className={`flex flex-col rounded-lg border p-6 transition duration-300 hover:-translate-y-1 sm:p-8 ${
                isSelected
                  ? 'border-accent/50 bg-accent/[0.05]'
                  : 'border-line bg-canvas hover:border-line'
              }`}
            >
              <div className="flex items-center gap-4">
                <IconBox icon={domain.icon} className="h-11 w-11" />
                <UiHeading as="h3" className="text-ink">
                  {domain.name}
                </UiHeading>
              </div>
              <p className="type-small mt-4 text-muted">{domain.desc}</p>

              <p className="type-eyebrow mt-5 uppercase tracking-wider text-muted">
                {copy.keySkillsTools}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {domain.skills.map((skill) => (
                  <li
                    key={skill}
                    className="type-small rounded-full border border-line bg-canvas px-3 py-1 text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="type-small mt-5 space-y-3 border-t border-line pt-5">
                <p className="flex items-start gap-2.5 text-muted">
                  <UiIcon symbol={Target} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="font-medium">{copy.project}</span> {domain.project}
                  </span>
                </p>
                <p className="flex items-start gap-2.5 text-muted">
                  <UiIcon symbol={Users} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {domain.enquiryOnly
                      ? 'New track - Confirm availability'
                      : copy.mentorSupportIncluded}
                  </span>
                </p>
              </div>

              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onSelectDomain(domain.name);
                  scrollToId('apply');
                }}
                className="type-control mt-6 inline-flex w-full items-center justify-center rounded-full border border-line px-5 py-3 text-muted transition hover:border-accent/50 hover:text-ink sm:w-auto sm:self-start"
              >
                {isSelected
                  ? 'Selected — Continue to Apply'
                  : domain.enquiryOnly
                    ? 'Enquire about this domain'
                    : 'Apply for this domain'}
              </button>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
