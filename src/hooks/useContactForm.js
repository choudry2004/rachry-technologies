import { useState } from 'react';

import { trackConversion } from '@/lib/analytics.js';
import { sendContactEnquiry } from '@/lib/contact.js';
import { EMAIL_REGEX, NAME_REGEX, PHONE_REGEX } from '@/lib/contact-validation.js';
export function useContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    setSubmitted(false);
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const fieldErrors = validate({ ...formData });
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const validate = (data) => {
    const newErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const phone = data.phone.trim();
    const message = data.message.trim();

    if (!name) {
      newErrors.name = 'Enter your name';
    } else if (!NAME_REGEX.test(name)) {
      newErrors.name = 'Name should be 2?80 characters';
    }

    if (!email) {
      newErrors.email = 'Enter your email';
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    // Phone is optional, but if the user types something, validate it properly
    if (phone && !PHONE_REGEX.test(phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }

    if (!data.subject) {
      newErrors.subject = "Select what you're looking for";
    }

    if (!message) {
      newErrors.message = 'Enter your message';
    } else if (message.length < 10) {
      newErrors.message = 'Message should be at least 10 characters';
    } else if (message.length > 2000) {
      newErrors.message = 'Message should be under 2000 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || new FormData(e.currentTarget).get('website')) return;
    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      document.getElementById(`contact-${Object.keys(newErrors)[0]}`)?.focus();
      return;
    }

    setSubmitted(false);
    setSubmitError('');
    setSubmitting(true);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject,
      message: formData.message.trim(),
    };

    try {
      await sendContactEnquiry(payload);

      setSubmitted(true);
      trackConversion('contact_form_success');
      setErrors({});
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setSubmitError(
        'Something went wrong. Please try again, or email us directly at team@rachrytechnolgies.in',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return {
    submitted,
    submitError,
    handleSubmit,
    submitting,
    errors,
    formData,
    handleChange,
    handleBlur,
  };
}
