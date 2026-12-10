import About from '@/components/sections/AboutIntro.jsx';
import CTA from '@/components/sections/CtaBand.jsx';
import Hero from '@/components/sections/Hero.jsx';
import Process from '@/components/sections/ProcessTimeline.jsx';
import Services from '@/components/sections/ServicesGrid.jsx';
import Technologies from '@/components/sections/TechnologyIndex.jsx';
import WhyRachry from '@/components/sections/WhyUs.jsx';
import { useSEO } from '@/hooks/useSEO.js';

function Home() {
  useSEO('/');

  return (
    <>
      <Hero />
      <Services />
      <About />
      <WhyRachry />
      <Technologies />
      <Process />
      <CTA />
    </>
  );
}

export default Home;
