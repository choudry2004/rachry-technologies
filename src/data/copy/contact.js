import { Clock, Mail, MapPin, Phone } from 'lucide-react';

import { company } from '@/data/company.js';
import { INTERNSHIP_CONTACT } from '@/features/internship/config.js';
export const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: 'Internship enquiries',
    value: INTERNSHIP_CONTACT.phone,
    href: INTERNSHIP_CONTACT.phoneHref,
  },
  { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
  { icon: Mail, label: 'Email us', value: company.email, href: company.emailHref },
  { icon: MapPin, label: 'Registered office', value: company.registeredOffice, href: null },
  { icon: Clock, label: 'Working hours', value: 'Mon - Sat, 9:00 AM - 6:00 PM', href: null },
];
export const SUBJECT_OPTIONS = [
  'Software & IT Solutions',
  'Digital Campus Solutions for Schools',
  'Creative & Design Solutions',
  'Digital Marketing',
  'Student Zone',
  'Products in Development',
  'Other',
];
export const copy = {
  sendMail: 'Send Mail',
  sending: 'Sending...',
  contact: 'Contact',
  get: 'Get',
  inTouch: 'in touch',
  tellUsAboutABusinessProjectAsk:
    'Tell us about a business project, ask about student opportunities, or get in touch about our products in development.',
  sendAnEnquiry: 'Send an enquiry',
  thanksForReachingOutWeLlGet: "Thanks for reaching out. We'll get back to you soon.",
  leaveEmpty: 'Leave empty',
  name: 'Name',
  yourFullName: 'Your full name',
  phone: 'Phone',
  item91000000000: '+91 00000 0000',
  email: 'Email',
  youCompanyCom: 'you@company.com',
  whatAreYouLookingFor: 'What are you looking for?',
  selectAService: 'Select a service',
  message: 'Message',
  item2000: '/2000',
  tellUsAboutYourProject: 'Tell us about your project...',
  pleaseAvoidSharingPasswordsOrSensitivePersonal:
    'Please avoid sharing passwords or sensitive personal information. ',
  readOurPrivacyPolicy: 'Read our privacy policy',
};
