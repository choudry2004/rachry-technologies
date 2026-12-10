import CompanyDetails from '@/components/sections/CompanyDetails.jsx';
import ContactEnquiry from '@/components/sections/contact/ContactEnquiry.jsx';
import ContactHero from '@/components/sections/contact/ContactHero.jsx';
import { useSEO } from '@/hooks/useSEO.js';

export default function Contact() {
  useSEO('/contact');

  return (
    <>
      <ContactHero />

      <CompanyDetails />

      <ContactEnquiry />
    </>
  );
}
