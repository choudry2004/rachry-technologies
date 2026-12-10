import { useMemo, useRef, useState } from 'react';

import { scrollBehavior } from '@/components/animations/useMotionScroll.js';
import {
  buildPayload,
  FIELD_ORDER,
  fieldId,
  submitToGoogleForm,
  validateAll,
} from '@/features/internship/application.js';
import { INTERNSHIP_PLANS, needsEmailApplication } from '@/features/internship/config.js';
const FIELD_BASE =
  'block w-full min-w-0 max-w-full rounded-xl border bg-canvas px-4 py-3 text-ink placeholder:text-muted   sm:py-2.5';
const FIELD_OK = 'border-line focus:border-accent/60';
const FIELD_BAD = 'border-error/70 focus:border-error';

export function useInternshipForm(selectedDomain, onDomainChange) {
  const [fields, setFields] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    college: '',
    course: '',
    year: '',
    duration: '',
  });
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  // Domain lives in the parent so the domain cards can pre-select it.
  const values = useMemo(() => ({ ...fields, domain: selectedDomain }), [fields, selectedDomain]);
  const emailApplication = needsEmailApplication(values.domain, values.duration);
  const selectedFee = INTERNSHIP_PLANS.find((plan) => plan.duration === values.duration)?.fee;
  const allErrors = useMemo(() => validateAll(values), [values]);

  // Errors appear only after the field was touched or a submit was attempted,
  // and disappear automatically once the value is corrected.
  const errorFor = (name) => (touched[name] || attempted ? allErrors[name] || '' : '');

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    if (name === 'domain') onDomainChange(value);
    else setFields((prev) => ({ ...prev, [name]: value }));
  };
  const handleBlur = (name) => () => setTouched((prev) => ({ ...prev, [name]: true }));

  const controlProps = (name) => {
    const error = errorFor(name);
    return {
      id: fieldId(name),
      name,
      value: values[name],
      onChange: handleChange(name),
      onBlur: handleBlur(name),
      'aria-invalid': error ? 'true' : 'false',
      'aria-describedby': error ? `${fieldId(name)}-error` : undefined,
      className: `${FIELD_BASE} ${error ? FIELD_BAD : FIELD_OK}`,
    };
  };

  const focusField = (name) => {
    const el = document.getElementById(fieldId(name));
    if (!el) return;
    el.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
    el.focus({ preventScroll: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current || emailApplication) return; // block unsupported provider options

    setAttempted(true);
    const firstInvalid = FIELD_ORDER.find((name) => allErrors[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    const payload = buildPayload(values);
    if (!payload) {
      setSubmitError(
        'Something is wrong with the details entered. Please check the form and try again.',
      );
      return;
    }

    submittingRef.current = true;
    setSubmitError('');
    setStatus('submitting');
    try {
      await submitToGoogleForm(payload);
      setStatus('success');
    } catch {
      setStatus('idle');
      setSubmitError(
        'We could not submit your application. Please check your internet connection and try again.',
      );
    } finally {
      submittingRef.current = false;
    }
  };

  return {
    controlProps,
    errorFor,
    handleSubmit,
    emailApplication,
    values,
    submitError,
    status,
    selectedFee,
  };
}
