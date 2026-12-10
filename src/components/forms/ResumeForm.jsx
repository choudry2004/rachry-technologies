import { CheckCircle2, Paperclip } from 'lucide-react';
import { useState } from 'react';

import { HIRING_EMAIL } from '@/components/sections/student-zone/support.js';
import {
  Button as UiButton,
  Heading as UiHeading,
  Icon as UiIcon,
  Input as UiInput,
} from '@/components/ui';
import { copy } from '@/data/copy/student-zone.js';
import { resumeFields } from '@/data/form-fields.js';

import { FieldControl } from './FieldControl.jsx';
export default function ResumeForm() {
  const [applicationEmail, setApplicationEmail] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const details = new FormData(form);
    const subject = 'Application for ' + details.get('role');
    const body = [
      'Name: ' + details.get('name'),
      'Email: ' + details.get('email'),
      'Experience: ' + details.get('experience'),
      'Resume: ' + fileName,
    ].join('\n');
    setApplicationEmail(
      'mailto:' +
        HIRING_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body),
    );
  };

  if (applicationEmail) {
    return (
      <div
        role="status"
        className="flex w-full min-w-0 max-w-full flex-col items-center justify-center gap-3 rounded-lg border border-accent/30 bg-accent/5 p-6 text-center sm:p-12"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/15">
          <UiIcon symbol={CheckCircle2} aria-hidden="true" className="icon-feature" />
        </div>

        <UiHeading as="h3" className="text-ink">
          {copy.finishYourApplicationByEmail}
        </UiHeading>

        <p className="type-small max-w-sm text-muted">
          {copy.openTheEmailDraftAttach}
          <strong>{fileName}</strong>
          {copy.andSendItToTheHiringTeam}{' '}
          <a href={applicationEmail} className="font-medium text-accent break-all">
            {copy.openEmailDraft}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid w-full min-w-0 max-w-full gap-4 sm:gap-5">
      <div className="fields-grid">
        {resumeFields.map((field) => (
          <FieldControl key={field.name} field={field} id={'resume-' + field.name} />
        ))}
      </div>
      <div className="w-full min-w-0 max-w-full">
        <label htmlFor="resume-upload" className="type-label mb-1.5 block text-muted">
          {copy.resume}
        </label>

        <label
          htmlFor="resume-upload"
          className="type-label flex w-full min-w-0 max-w-full cursor-pointer flex-col gap-3 rounded-xl border border-dashed border-line bg-canvas px-4 py-3.5 text-muted transition hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex min-w-0 max-w-full items-center gap-2">
            <UiIcon symbol={Paperclip} aria-hidden="true" className="shrink-0" />

            <span className="min-w-0 truncate">{fileName || 'Choose your resume (PDF, DOC)'}</span>
          </span>

          <span className="type-small inline-flex w-full shrink-0 items-center justify-center rounded-full bg-tint px-3 py-2 font-medium text-muted sm:w-auto sm:py-1">
            {copy.browse}
          </span>
        </label>

        <UiInput
          id="resume-upload"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
          className="sr-only"
          required
        />
      </div>

      <UiButton
        type="submit"
        className="type-control mt-1 inline-flex w-full min-w-0 items-center justify-center rounded-full bg-tint px-6 py-3 text-ink sm:w-auto"
      >
        {copy.prepareEmailApplication}
      </UiButton>

      <p className="type-small min-w-0 max-w-full text-muted">
        {copy.preferEmailSendYourResumeDirectlyTo}{' '}
        <a href={`mailto:${HIRING_EMAIL}`} className="font-medium text-accent break-all">
          {HIRING_EMAIL}
        </a>
      </p>
    </form>
  );
}
