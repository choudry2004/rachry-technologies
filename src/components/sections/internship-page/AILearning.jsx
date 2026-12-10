import { Check } from 'lucide-react';

import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Icon as UiIcon, Text as UiText } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { AI_PRINCIPLES, AI_TOPICS } from '@/data/internship.js';
export default function AILearning() {
  return (
    <Section id="ai" tone="secondary">
      <div className="rounded-lg border border-line bg-gradient-to-br from-accent/10 to-accent/10 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow={copy.aiAssistedLearning}
              title={copy.learnToBuildWithAi}
              subtitle={copy.studentsWillLearnHowModernAiTools}
            />
            <UiText className="type-body mt-5 text-muted">{copy.aiIsAToolThatSupportsYour}</UiText>

            <div className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8">
              {AI_PRINCIPLES.map((item, i) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="type-small rounded-full border border-line bg-canvas px-3 py-1.5 font-medium text-muted">
                    {item}
                  </span>
                  {i < AI_PRINCIPLES.length - 1 && (
                    <span className="text-[color:var(--icon-color)]" aria-hidden="true">
                      +
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-3">
            {AI_TOPICS.map((topic) => (
              <li
                key={topic}
                className="flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                  <UiIcon symbol={Check} aria-hidden="true" />
                </span>
                <span className="type-small text-muted">{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
