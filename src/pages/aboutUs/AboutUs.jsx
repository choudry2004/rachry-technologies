import AboutUsHero from '@/components/sections/about-us/AboutUsHero.jsx';
import FounderProfile from '@/components/sections/about-us/FounderProfile.jsx';
import OurApproach from '@/components/sections/about-us/OurApproach.jsx';
import OurPromise from '@/components/sections/about-us/OurPromise.jsx';
import WhatWeDo from '@/components/sections/about-us/WhatWeDo.jsx';
import WhyRachry from '@/components/sections/about-us/WhyRachry.jsx';
import CompanyDetails from '@/components/sections/CompanyDetails.jsx';
import CTA from '@/components/sections/CtaBand.jsx';
import { FOUNDER_SCHEMA } from '@/data/founder.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function AboutUs() {
  useSEO('/about');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FOUNDER_SCHEMA),
        }}
      />

      <AboutUsHero />

      <CompanyDetails />

      <FounderProfile />

      <OurApproach />

      <WhatWeDo />

      <WhyRachry />

      <OurPromise />

      <CTA />
    </>
  );
}
