import { lazy } from 'react';

import Home from '@/pages/home/Home.jsx';

// Public paths are preserved; SEO config and this registry must match.
export const routeComponents = {
  '/': Home,
  '/about': lazy(() => import('@/pages/aboutUs/AboutUs.jsx')),
  '/our-strategy': lazy(() => import('@/pages/ourStrategy/OurStrategy.jsx')),
  '/contact': lazy(() => import('@/pages/contact/Contact.jsx')),
  '/internship': lazy(() => import('@/pages/internship/Internship.jsx')),
  '/services/software-it': lazy(() => import('@/pages/softwareIT/SoftwareIT.jsx')),
  '/services/creative-design': lazy(() => import('@/pages/creativeDesign/CreativeDesign.jsx')),
  '/services/digital-marketing': lazy(
    () => import('@/pages/digitalMarketing/DigitalMarketing.jsx'),
  ),
  '/services/student-zone': lazy(() => import('@/pages/studentZone/StudentZone.jsx')),
  '/privacy-policy': lazy(() => import('@/pages/privacyPolicy/PrivacyPolicy.jsx')),
  '/terms-conditions': lazy(() => import('@/pages/termsConditions/TermsConditions.jsx')),
};
