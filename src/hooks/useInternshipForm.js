import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { scrollBehavior } from '@/components/animations/useMotionScroll.js';
import {
  buildPayload,
  buildRegistration,
  FIELD_ORDER,
  fieldId,
  submitToGoogleForm,
  validateAll,
} from '@/features/internship/application.js';
import { INTERNSHIP_PLANS } from '@/features/internship/config.js';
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
    referralCode: '',
  });
  const { search } = useLocation();
  const [receipt, setReceipt] = useState('');
  const [invalidCode, setInvalidCode] = useState(false);
  useEffect(() => {
    const code = new URLSearchParams(search).get('ref');
    if (code !== null) {
      setFields((previous) => ({
        ...previous,
        referralCode: code.trim().toUpperCase().slice(0, 33),
      }));
      setInvalidCode(false);
    }
  }, [search]);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);
  const pending = useRef({});

  // Domain lives in the parent so the domain cards can pre-select it.
  const values = useMemo(() => ({ ...fields, domain: selectedDomain }), [fields, selectedDomain]);
  const tracking = import.meta.env.VITE_INTERNSHIP_TRACKING === 'true';
  const selectedFee = INTERNSHIP_PLANS.find((plan) => plan.duration === values.duration)?.fee;
  const allErrors = useMemo(() => validateAll(values), [values]);

  // Errors appear only after the field was touched or a submit was attempted,
  // and disappear automatically once the value is corrected.
  const errorFor = (name) =>
    name === 'referralCode' && invalidCode
      ? 'This code is inactive or unknown. Check it with your referrer or clear it to apply directly.'
      : touched[name] || attempted
        ? allErrors[name] || ''
        : '';

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    if (name === 'referralCode') setInvalidCode(false);
    setSubmitError('');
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
    if (submittingRef.current) return; // block unsupported provider options

    setAttempted(true);
    const firstInvalid = [...FIELD_ORDER, 'referralCode'].find((name) => allErrors[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    const payload = tracking ? buildRegistration(values) : buildPayload(values);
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
      if (tracking) {
        const key = JSON.stringify(payload);
        if (pending.current.key !== key) pending.current = { key, id: crypto.randomUUID() };
        const response = await fetch('/api/internship', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, id: pending.current.id }),
          signal: AbortSignal.timeout(20000),
        });
        const result = await response.json();
        if (response.status === 422 && result.error === 'referral') {
          setInvalidCode(true);
          setStatus('idle');
          focusField('referralCode');
          return;
        }
        if (!response.ok || result.receipt !== pending.current.id) throw Error('No receipt');
        setReceipt(result.receipt);
      } else await submitToGoogleForm(payload);
      setStatus('success');
    } catch {
      setStatus('idle');
      setSubmitError(
        'We could not confirm receipt. Retry with the same details or contact the team before paying.',
      );
    } finally {
      submittingRef.current = false;
    }
  };

  return {
    tracking,
    receipt,
    controlProps,
    errorFor,
    handleSubmit,
    values,
    submitError,
    status,
    selectedFee,
  };
}
