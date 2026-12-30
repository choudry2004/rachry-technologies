import { AlertCircle, CheckCircle2 } from 'lucide-react';

import { Heading as UiHeading, Icon as UiIcon } from '@/components/ui';
import { copy } from '@/data/copy/internship-form.js';
import { internshipFields } from '@/data/form-fields.js';
import { ENQUIRY_DOMAINS } from '@/data/internship/domains.js';
import { fieldId } from '@/features/internship/application.js';
import { INTERNSHIP_CONTACT } from '@/features/internship/config.js';
import PrimaryButton from '@/features/internship/PrimaryButton.jsx';
import { useInternshipForm } from '@/hooks/useInternshipForm.js';

import { FieldControl } from './FieldControl.jsx';
export default function InternshipForm({ selectedDomain, onDomainChange }) {
  const {
    tracking,
    receipt,
    controlProps,
    errorFor,
    handleSubmit,
    values,
    submitError,
    status,
    selectedFee,
  } = useInternshipForm(selectedDomain, onDomainChange);
  const enquiry = ENQUIRY_DOMAINS.includes(values.domain);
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
          {receipt
            ? enquiry
              ? 'Enquiry recorded'
              : 'Application recorded'
            : copy.applicationSentForProcessing}
        </UiHeading>
        <p className="type-small max-w-md break-words text-muted">
          {receipt
            ? 'Your reference is ' +
              receipt +
              '. Our team will contact you about availability and next steps.'
            : copy.yourBrowserHasSentTheApplicationTo}
        </p>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      noValidate
      className="grid w-full min-w-0 max-w-full gap-4 sm:gap-5"
    >
      <fieldset disabled={isSubmitting} className="grid min-w-0 gap-4 border-0 p-0 sm:gap-5">
        <legend className="sr-only">{copy.internshipApplicationDetails}</legend>
        <div className="fields-grid items-start">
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
        <div className="min-w-0 border-t border-line pt-5">
          <FieldControl
            field={{
              name: 'referralCode',
              label: 'Referral code (optional)',
              placeholder: 'Enter the code you received',
              autoComplete: 'off',
              maxLength: 32,
            }}
            id={fieldId('referralCode')}
            error={errorFor('referralCode')}
            control={controlProps('referralCode')}
          />
          <p className="type-small mt-2 text-muted">
            If someone shared a referral link, their code appears here. Leave this blank if you
            found us directly.
          </p>
        </div>
      </fieldset>
      {enquiry && (
        <p role="status" className="type-small text-accent">
          This new track is for enquiries only. Please confirm availability before payment.
        </p>
      )}

      {submitError && (
        <div
          role="alert"
          className="type-small flex items-start gap-2.5 rounded-xl border border-error/40 bg-error/[0.06] p-3.5 text-error"
        >
          <UiIcon symbol={AlertCircle} className="mt-0.5 shrink-0" aria-hidden="true" />
          {submitError}
        </div>
      )}

      <div className="grid min-w-0 gap-4 border-t border-line pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="type-label text-muted">
            Program fee{values.duration && ' (' + values.duration + ')'}
          </span>
          <strong className="text-accent">{selectedFee || 'Select a duration'}</strong>
        </div>
        {values.domain && <p className="type-small text-muted">{values.domain}</p>}
        <p className="type-small text-muted">
          No payment now. Wait for our team to confirm availability and send payment instructions.
        </p>
        <div role="status" className="type-small rounded-xl bg-tint p-4 text-ink">
          {tracking
            ? 'Submit here to receive a reference number. No email is needed.'
            : 'This form sends your details to Google Forms. You do not need to send an email.'}
        </div>
        <PrimaryButton full type="submit" disabled={isSubmitting} loading={isSubmitting}>
          {isSubmitting ? 'Submitting...' : enquiry ? 'Send enquiry' : 'Submit application'}
        </PrimaryButton>
      </div>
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
