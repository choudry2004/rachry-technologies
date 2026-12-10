import { Check } from 'lucide-react';

import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { CHECKLIST } from '@/data/internship.js';
export default function WhatStudentsGet() {
  return (
    <Section id="included">
      <SectionHeading
        eyebrow={copy.whatStudentsGet}
        title={copy.everythingIncludedInTheInternship}
      />
      <div className="mt-10 rounded-lg border border-line bg-canvas p-6 sm:mt-14 sm:p-10">
        <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHECKLIST.map((item) => (
            <li key={item} className="type-small flex items-start gap-3 text-muted">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                <UiIcon symbol={Check} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
