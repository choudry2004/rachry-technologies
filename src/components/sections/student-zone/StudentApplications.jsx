import { Briefcase, Home } from 'lucide-react';

import ResumeForm from '@/components/forms/ResumeForm.jsx';
import {
  Button as UiButton,
  Heading as UiHeading,
  Icon as UiIcon,
  Section as UiSection,
} from '@/components/ui';
import { HIRING_ROLES } from '@/data/copy/student-zone.js';
import { copy } from '@/data/copy/student-zone.js';
export default function StudentApplications() {
  return (
    <UiSection
      id="apply-form"
      className="editorial-section relative overflow-hidden bg-paper py-16 sm:py-24 lg:py-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-lg border border-line bg-canvas p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col items-start justify-between gap-6 sm:gap-10 lg:flex-row lg:items-center">
            <div className="max-w-xl text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
                <UiIcon symbol={Briefcase} aria-hidden="true" />
                <span className="type-eyebrow uppercase tracking-wider text-accent">
                  {copy.weReHiring}
                </span>
              </div>
              <UiHeading className="mt-4 sm:mt-5 tracking-tight text-ink">
                {copy.joinOurTeam100WorkFromHome}
              </UiHeading>
              <p className="type-small mt-4 sm:mt-5 flex items-center gap-2 font-medium text-muted">
                <UiIcon symbol={Home} aria-hidden="true" className="shrink-0" />
                {copy.fullyRemoteRolesOpenToFreshersWith}
              </p>
            </div>

            <UiButton
              as="a"
              href="#apply-form-fields"
              className="type-control inline-flex w-full sm:w-auto shrink-0 items-center justify-center rounded-full bg-tint px-6 py-3 text-ink"
            >
              {copy.applyNow}
            </UiButton>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:gap-5 sm:pt-8 lg:grid-cols-3">
            {HIRING_ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.title}
                  className="flex flex-col rounded-lg border border-line bg-canvas p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-tint">
                      <UiIcon symbol={Icon} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="type-small font-semibold text-ink">{role.title}</p>
                      <p className="type-small mt-0.5 text-accent">{role.experience}</p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {role.criteria.map((point) => (
                      <li key={point} className="type-small flex items-start gap-2 text-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div id="apply-form-fields" className="mt-10 border-t border-line pt-8 sm:mt-12 sm:pt-10">
            <UiHeading as="h3" className="text-ink">
              {copy.applyWithYourResume}
            </UiHeading>
            <p className="type-small mt-1 text-muted">{copy.enterYourDetailsAndChooseYourResume}</p>
            <div className="mt-6 sm:mt-8">
              <ResumeForm />
            </div>
          </div>
        </div>
      </div>
    </UiSection>
  );
}
