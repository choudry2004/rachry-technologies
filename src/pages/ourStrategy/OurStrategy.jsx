import CTA from '@/components/sections/CtaBand.jsx';
import HowWeWork from '@/components/sections/our-strategy/HowWeWork.jsx';
import InOneLine from '@/components/sections/our-strategy/InOneLine.jsx';
import LookingAhead from '@/components/sections/our-strategy/LookingAhead.jsx';
import OurStrategyHero from '@/components/sections/our-strategy/OurStrategyHero.jsx';
import StrategyStory from '@/components/sections/our-strategy/StrategyStory.jsx';
import Process from '@/components/sections/ProcessTimeline.jsx';
import { useSEO } from '@/hooks/useSEO.js';
export default function OurStrategy() {
  useSEO('/our-strategy');
  return (
    <>
      <OurStrategyHero />

      <StrategyStory />

      <HowWeWork />

      <InOneLine />

      <LookingAhead />

      <Process />

      <CTA />
    </>
  );
}
