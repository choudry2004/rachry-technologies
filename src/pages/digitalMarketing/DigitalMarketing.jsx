import CTA from '@/components/sections/CtaBand.jsx';
import FeatureList from '@/components/sections/FeatureList.jsx';
import ServiceCatalogue from '@/components/sections/ServiceCatalogue.jsx';
import ServiceHero from '@/components/sections/ServiceHero.jsx';
import { catalogue } from '@/data/copy/digital-marketing.js';
import { hero } from '@/data/copy/digital-marketing.js';
import { process } from '@/data/copy/digital-marketing.js';
import { benefits } from '@/data/copy/digital-marketing.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function DigitalMarketing() {
  useSEO('/services/digital-marketing');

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
