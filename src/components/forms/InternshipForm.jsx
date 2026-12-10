import { AlertCircle, CheckCircle2 } from 'lucide-react';

import { Heading as UiHeading, Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-form.js';
import { internshipFields } from '@/data/form-fields.js';
import { fieldId } from '@/features/internship/application.js';
import { INTERNSHIP_CONTACT } from '@/features/internship/config.js';
import PrimaryButton from '@/features/internship/PrimaryButton.jsx';
import { useInternshipForm } from '@/hooks/useInternshipForm.js';

import { FieldControl } from './FieldControl.jsx';
export default function InternshipForm({ selectedDomain, onDomainChange }) {
  const {
    controlProps,
    errorFor,
    handleSubmit,
    emailApplication,
    values,
    submitError,
    status,
    selectedFee,
  } = useInternshipForm(selectedDomain, onDomainChange);
  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex w-full flex-col items-center gap-3 rounded-lg border border-accent/30 bg-accent/5 p-8 text-center sm:p-12"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15">
          <UiIcon symbol={CheckCircle2} className="icon-feature" aria-hidden="true" />
        </div>
        <UiHeading as="h3" className="text-ink">
          {copy.applicationSentForProcessing}
        </UiHeading>
        <p className="type-small max-w-md text-muted">{copy.yourBrowserHasSentTheApplicationTo}</p>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid w-full min-w-0 max-w-full gap-4 sm:gap-5"
    >
      <fieldset disabled={isSubmitting} className="grid min-w-0 gap-4 border-0 p-0 sm:gap-5">
        <legend className="sr-only">{copy.internshipApplicationDetails}</legend>
        <div className="fields-grid">
          {internshipFields.map((field) => (
            <FieldControl
              key={field.name}
              field={field}
              id={fieldId(field.name)}
              error={errorFor(field.name)}
              control={controlProps(field.name)}
            />
          ))}
        </div>
      </fieldset>

      {submitError && (
        <div
          role="alert"
          className="type-small flex items-start gap-2.5 rounded-xl border border-error/40 bg-error/[0.06] p-3.5 text-error"
        >
          <UiIcon symbol={AlertCircle} className="mt-0.5 shrink-0" aria-hidden="true" />
          {submitError}
        </div>
      )}

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {emailApplication ? (
          <a
            className="type-small font-semibold text-accent underline"
            href={`mailto:${INTERNSHIP_CONTACT.email}?subject=${encodeURIComponent(`Internship application: ${values.domain || 'Domain enquiry'} - ${values.duration || 'Duration enquiry'}`)}`}
          >
            {copy.applyByEmail}
          </a>
        ) : (
          <PrimaryButton type="submit" disabled={isSubmitting} loading={isSubmitting}>
            {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
          </PrimaryButton>
        )}
        <p className="type-small text-muted">
          {copy.programFee}
          <span className="font-semibold text-ink">
            {selectedFee || 'Select duration to see fee'}
          </span>
          {copy.noPaymentIsTakenOnThisPage}
        </p>
      </div>
      {emailApplication && (
        <p role="status" className="type-small text-muted">
          {copy.forThisDomainOrDurationEmailYour}
          <a className="text-accent underline" href={INTERNSHIP_CONTACT.whatsappHref}>
            {copy.enquireOnWhatsapp}
          </a>
          .
        </p>
      )}
      <p className="type-small text-muted">
        {copy.graduatesCanEnterNAForInstitution}
        <a className="text-accent underline" href={INTERNSHIP_CONTACT.whatsappHref}>
          {copy.contactUsDirectlyToApply}
        </a>
        .
      </p>
    </form>
  );
}
