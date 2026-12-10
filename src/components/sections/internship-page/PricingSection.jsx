import { Check } from 'lucide-react';

import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { PRICING_INCLUDES } from '@/data/internship.js';
import { APPLY_LABEL, INTERNSHIP_PLANS, PROGRAM_NAME } from '@/features/internship/config.js';
import PrimaryButton from '@/features/internship/PrimaryButton.jsx';
export default function PricingSection({ onApply }) {
  return (
    <Section id="pricing" glow="blue">
      <SectionHeading eyebrow={copy.programFee} title={copy.chooseYourInternshipDuration} />

      <div className="mx-auto mt-10 max-w-xl rounded-lg border border-accent/30 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 text-center sm:mt-14 sm:p-10">
        <p className="type-label text-muted">{PROGRAM_NAME}</p>

        <div className="mt-5">
          <dl className="space-y-4">
            {INTERNSHIP_PLANS.map((plan) => (
              <div key={plan.duration} className="border-b border-line pb-4">
                <dt className="type-body text-ink">
                  {plan.duration} - {plan.fee}
                </dt>
                <dd className="type-small mt-1 text-muted">{plan.outcome}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="mx-auto mt-7 max-w-sm space-y-3 text-left">
          {PRICING_INCLUDES.map((item) => (
            <li key={item} className="type-small flex items-start gap-3 text-muted">
              <UiIcon symbol={Check} className="mt-0.5 shrink-0" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <PrimaryButton onClick={onApply} full className="mt-8">
          {APPLY_LABEL}
        </PrimaryButton>
        <p className="type-small mt-3 text-muted">{copy.durationStartsFromYourJoiningDateThis}</p>
      </div>
    </Section>
  );
}
