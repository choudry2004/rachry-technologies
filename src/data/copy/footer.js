import { BriefcaseBusiness, Camera, Mail, MapPin, Phone } from 'lucide-react';

import { company } from '@/data/company.js';
export const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Software & IT Solutions', href: '/services/software-it' },
  { label: 'Creative & Design Solutions', href: '/services/creative-design' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'Student Zone', href: '/services/student-zone' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Strategy', href: '/our-strategy' },
  { label: 'Contact', href: '/contact' },
];
export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: company.socialProfiles[0],
    icon: Camera,
  },

  {
    label: 'LinkedIn',
    href: company.socialProfiles[1],
    icon: BriefcaseBusiness,
  },
];
export const CONTACT_INFO = [
  { icon: Phone, value: company.phone, href: company.phoneHref },
  { icon: Mail, value: company.email, href: company.emailHref },
  { icon: MapPin, value: `Registered office: ${company.registeredOffice}`, href: null },
];
export const copy = {
  rachryTechnologies: 'RACHRY TECHNOLOGIES',
  cin: 'CIN: ',
  quickLinks: 'Quick Links',
  contact: 'Contact',
  letSTalk: "Let's talk",
  haveAProjectInMindLetS: "Have a project in mind? Let's discuss it.",
  bookAFreeConsultation: 'Book a free consultation',
  item2026: '© 2026 ',
  allRightsReserved: '. All rights reserved.',
  privacyPolicy: 'Privacy Policy',
  termsConditions: 'Terms & Conditions',
};
