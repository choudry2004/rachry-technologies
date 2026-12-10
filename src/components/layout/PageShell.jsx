import { Outlet } from 'react-router-dom';

import CinematicMotion from '@/components/animations/MotionLayer.jsx';
import { BackgroundLine } from '@/components/layout/BackgroundLine.jsx';
import Footer from '@/components/layout/Footer.jsx';
import Navbar from '@/components/layout/Navbar.jsx';

function PageShell() {
  return (
    <>
      <CinematicMotion />
      <BackgroundLine />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default PageShell;
