import { Award, Check, QrCode } from 'lucide-react';

import IconBox from '@/components/sections/internship-page/IconBox.jsx';
import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
export default function CertificateSection() {
  return (
    <Section id="certificate" tone="secondary">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow={copy.certificate}
            title={copy.earnAProfessionalInternshipCertificate}
            subtitle={copy.studentsWhoSuccessfullyCompleteTheInternshipRequirements}
          />
          <ul className="type-small mt-6 space-y-3 text-muted">
            {[
              'Issued by Rachry Technologies',
              'Awarded after successful completion',
              'Internship work verified before issue',
            ].map((line) => (
              <li key={line} className="flex items-center gap-2.5">
                <UiIcon symbol={Check} className="shrink-0" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>

        <figure>
          <div className="rounded-lg border border-line bg-canvas p-3 sm:p-5">
            <div className="rounded-xl border border-line bg-paper p-5 text-center sm:p-8">
              <div className="flex items-center justify-center gap-2.5">
                <IconBox icon={Award} className="h-9 w-9" />
                <span className="type-body font-semibold text-ink">{copy.rachryTechnologies}</span>
              </div>

              <p className="type-eyebrow mt-5 uppercase tracking-[0.25em] text-accent">
                {copy.certificateOfInternshipCompletion}
              </p>
              <p className="type-small mt-4 text-muted">{copy.thisIsToCertifyThat}</p>
              <p className="type-subheading mt-2 border-b border-line pb-2 font-semibold text-ink">
                {copy.studentName}
              </p>
              <p className="type-small mt-3 text-muted">
                {copy.hasSuccessfullyCompletedTheVirtualInternshipProgram}
              </p>
              <p className="type-label mt-1 text-muted">{copy.internshipDomain}</p>

              <dl className="type-small mt-5 grid grid-cols-1 gap-3 border-t border-line pt-4 text-left min-[420px]:grid-cols-3">
                <div>
                  <dt className="text-muted">{copy.duration}</dt>
                  <dd className="mt-0.5 font-medium text-muted">{copy.duration2}</dd>
                </div>
                <div>
                  <dt className="text-muted">{copy.completionDate}</dt>
                  <dd className="mt-0.5 font-medium text-muted">{copy.ddMmYyyy}</dd>
                </div>
                <div>
                  <dt className="text-muted">{copy.certificateId}</dt>
                  <dd className="mt-0.5 font-medium text-muted">{copy.certificateId2}</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-end justify-between gap-4">
                <div className="text-left">
                  <div className="h-px w-28 bg-tint" />
                  <p className="type-small mt-1.5 text-muted">{copy.authorizedSignature}</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-line bg-canvas">
                    <UiIcon symbol={QrCode} className="icon-feature" aria-hidden="true" />
                  </div>
                  <p className="type-small text-muted">{copy.scanToVerify}</p>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="type-small mt-3 text-center text-muted">
            {copy.sampleLayoutForPreviewActualCertificateDesign}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
