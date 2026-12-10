import { useRef, useState } from 'react';

import { scrollBehavior } from '@/components/animations/useMotionScroll.js';
import ApplicationForm from '@/components/forms/InternshipForm.jsx';
import AILearning from '@/components/sections/internship-page/AILearning.jsx';
import CareerSupport from '@/components/sections/internship-page/CareerSupport.jsx';
import CertificateSection from '@/components/sections/internship-page/CertificateSection.jsx';
import Domains from '@/components/sections/internship-page/Domains.jsx';
import FAQSection from '@/components/sections/internship-page/FAQSection.jsx';
import Hero from '@/components/sections/internship-page/Hero.jsx';
import LearningJourney from '@/components/sections/internship-page/LearningJourney.jsx';
import MentorSupport from '@/components/sections/internship-page/MentorSupport.jsx';
import PracticalProject from '@/components/sections/internship-page/PracticalProject.jsx';
import PricingSection from '@/components/sections/internship-page/PricingSection.jsx';
import ProcessTimeline from '@/components/sections/internship-page/ProcessTimeline.jsx';
import ProgramBenefits from '@/components/sections/internship-page/ProgramBenefits.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { scrollToId } from '@/components/sections/internship-page/support.js';
import WhatStudentsGet from '@/components/sections/internship-page/WhatStudentsGet.jsx';
import WhoCanJoin from '@/components/sections/internship-page/WhoCanJoin.jsx';
import { copy } from '@/data/copy/internship-page.js';
import { APPLICATIONS_STATUS, INTERNSHIP_CONTACT } from '@/features/internship/config.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function Internship() {
  useSEO('/internship');

  const [selectedDomain, setSelectedDomain] = useState('');
  const formSection = useRef(null);
  const goToForm = () =>
    formSection.current?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });

  return (
    <>
      <Hero onApply={goToForm} onExplore={() => scrollToId('program')} />
      <div className="type-small mx-auto max-w-3xl px-5 py-6 text-center text-muted">
        {copy.onlineInternships13Or6Months}
        <br />
        {copy.internshipEnquiries}
        <a className="text-accent underline" href={INTERNSHIP_CONTACT.phoneHref}>
          {INTERNSHIP_CONTACT.phone}
        </a>{' '}
        |{' '}
        <a className="text-accent underline" href={INTERNSHIP_CONTACT.whatsappHref}>
          {copy.whatsapp}
        </a>
      </div>
      <WhoCanJoin />
      <LearningJourney />
      <AILearning />
      <Domains selectedDomain={selectedDomain} onSelectDomain={setSelectedDomain} />
      <MentorSupport />
      <PracticalProject />
      <ProgramBenefits />
      <WhatStudentsGet />
      <CertificateSection />
      <CareerSupport />
      <ProcessTimeline />
      <PricingSection onApply={goToForm} />

      <section
        ref={formSection}
        id="apply"
        className="relative scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[800px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow={copy.applyNow}
            title={copy.applyForTheInternship}
            subtitle={`${APPLICATIONS_STATUS}. Fill in your details below. Our team will review your application and contact you with the next steps.`}
          />
          <div className="mx-auto mt-10 max-w-2xl rounded-lg border border-line bg-canvas p-5 sm:mt-12 sm:p-10">
            <ApplicationForm selectedDomain={selectedDomain} onDomainChange={setSelectedDomain} />
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
