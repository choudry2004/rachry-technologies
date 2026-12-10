import CTA from '@/components/sections/CtaBand.jsx';
import ServiceCatalogue from '@/components/sections/ServiceCatalogue.jsx';
import ServiceHero from '@/components/sections/ServiceHero.jsx';
import InternshipProgram from '@/components/sections/student-zone/InternshipProgram.jsx';
import StudentApplications from '@/components/sections/student-zone/StudentApplications.jsx';
import { catalogue } from '@/data/copy/student-zone.js';
import { hero } from '@/data/copy/student-zone.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function StudentZone() {
  useSEO('/services/student-zone');

  return (
    <>
      <ServiceHero {...hero} />

      <ServiceCatalogue {...catalogue} />

      <InternshipProgram />

      <StudentApplications />

      <CTA />
    </>
  );
}
