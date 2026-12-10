import { Button, Input } from '@/components/ui';
import { copy } from '@/data/copy/contact.js';
import { contactFields } from '@/data/form-fields.js';
import { useContactForm } from '@/hooks/useContactForm.js';

import { FieldControl } from './FieldControl.jsx';
/** Contact provider form with inline validation, retry and success feedback. */
export function ContactForm() {
  const {
    submitted,
    submitError,
    handleSubmit,
    submitting,
    errors,
    formData,
    handleChange,
    handleBlur,
  } = useContactForm();
  return (
    <div className="ui-card">
      {submitted && <p role="status">{copy.thanksForReachingOutWeLlGet}</p>}
      {submitError && <p role="alert">{submitError}</p>}
      <form id="enquiry" noValidate aria-busy={submitting} onSubmit={handleSubmit}>
        <div hidden>
          <label htmlFor="website">{copy.leaveEmpty}</label>
          <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="contact-fields">
          {contactFields.map((field) => (
            <FieldControl
              key={field.name}
              field={field}
              id={'contact-' + field.name}
              error={errors[field.name]}
              control={{ value: formData[field.name], onChange: handleChange, onBlur: handleBlur }}
              hint={
                field.multiline && (
                  <small>
                    {formData.message.trim().length}
                    {copy.item2000}
                  </small>
                )
              }
            />
          ))}
        </div>
        <Button type="submit" disabled={submitting} className="mt-6">
          {submitting ? copy.sending : copy.sendMail}
        </Button>
      </form>
    </div>
  );
}
