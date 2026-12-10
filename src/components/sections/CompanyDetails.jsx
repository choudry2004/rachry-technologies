import { Heading as UiHeading } from '@/components/ui';
import { company } from '@/data/company.js';
import { copy } from '@/data/copy/company-details.js';

export default function CompanyDetails() {
  return (
    <section
      aria-label={copy.companyRegistrationDetails}
      className="bg-paper px-5 py-10 sm:px-8 sm:py-14 lg:px-12"
    >
      <div className="mx-auto max-w-6xl rounded-lg border border-accent/15 bg-cyan-300/[0.03] p-6 sm:p-10">
        <p className="type-eyebrow uppercase tracking-[0.2em] text-accent">
          {copy.companyInformation}
        </p>
        <UiHeading className="mt-3 text-ink">{company.legalName}</UiHeading>
        <p className="type-small mt-3 text-muted">
          {copy.aPrivateLimitedCompanyIncorporatedInTamil}
          {company.incorporationDateLabel}.
        </p>
        <dl className="type-small mt-7 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="font-medium text-muted">{copy.corporateIdentityNumberCin}</dt>
            <dd className="mt-2 break-all text-accent">{company.cin}</dd>
          </div>
          <div>
            <dt className="font-medium text-muted">{copy.registeredOffice}</dt>
            <dd className="mt-2 text-muted">
              <address className="not-italic">{company.registeredOffice}</address>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
