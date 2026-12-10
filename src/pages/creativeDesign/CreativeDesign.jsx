import CTA from '@/components/sections/CtaBand.jsx';
import FeatureList from '@/components/sections/FeatureList.jsx';
import ServiceCatalogue from '@/components/sections/ServiceCatalogue.jsx';
import ServiceHero from '@/components/sections/ServiceHero.jsx';
import { catalogue } from '@/data/copy/creative-design.js';
import { hero } from '@/data/copy/creative-design.js';
import { process } from '@/data/copy/creative-design.js';
import { benefits } from '@/data/copy/creative-design.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function CreativeDesign() {
  useSEO('/services/creative-design');

  return (
    <>
      <ServiceHero {...hero} />

      <ServiceCatalogue {...catalogue} />

      <FeatureList {...benefits} />

      <FeatureList {...process} />

      <CTA />
    </>
  );
}
