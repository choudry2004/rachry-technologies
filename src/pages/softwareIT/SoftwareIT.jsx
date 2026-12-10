import CTA from '@/components/sections/CtaBand.jsx';
import FeatureList from '@/components/sections/FeatureList.jsx';
import ServiceCatalogue from '@/components/sections/ServiceCatalogue.jsx';
import ServiceHero from '@/components/sections/ServiceHero.jsx';
import PlatformsWeUse from '@/components/sections/software-it/PlatformsWeUse.jsx';
import { catalogue } from '@/data/copy/software-it.js';
import { process } from '@/data/copy/software-it.js';
import { hero } from '@/data/copy/software-it.js';
import { benefits } from '@/data/copy/software-it.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function SoftwareIT() {
  useSEO('/services/software-it');
  return (
    <>
      <ServiceHero {...hero} />

      <ServiceCatalogue {...catalogue} />

      <FeatureList {...benefits} />

      <FeatureList {...process} />

      <PlatformsWeUse />

      <CTA />
    </>
  );
}
