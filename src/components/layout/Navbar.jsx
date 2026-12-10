import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import logo from '@/assets/rachry-wordmark.webp';
import { scrollBehavior } from '@/components/animations/useMotionScroll.js';
import { MenuOverlay } from '@/components/layout/MenuOverlay.jsx';
import { Button, Icon } from '@/components/ui';
import { navCopy as copy } from '@/data/navigation.js';
export default function Navbar() {
  const [group, setGroup] = useState(null);
  const { pathname } = useLocation();
  function contact(e) {
    setGroup(null);
    if (pathname === '/contact') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    }
  }
  return (
    <nav className="site-header" aria-label="Main navigation">
      <div className="masthead">
        <Link to="/">
          <img alt={copy.brand} src={logo} width="424" height="113" />
        </Link>
        <div className="nav-links">
          <Link to="/">{copy.home}</Link>
          {['services', 'company'].map((key) => (
            <button
              key={key}
              aria-haspopup="dialog"
              aria-controls="mobile-navigation"
              aria-expanded={group === key}
              onClick={() => setGroup(key)}
            >
              {copy[key]}
            </button>
          ))}
        </div>
        <div className="nav-end">
          <Button as={Link} to="/contact" onClick={contact}>
            {copy.cta}
          </Button>
          <button
            className="menu-opener"
            aria-label={copy.toggle}
            aria-haspopup="dialog"
            aria-controls="mobile-navigation"
            aria-expanded={!!group}
            onClick={() => setGroup('all')}
          >
            <Icon symbol={Menu} />
          </button>
        </div>
      </div>
      <MenuOverlay
        open={!!group}
        first={group}
        onClose={() => setGroup(null)}
        onContact={contact}
      />
    </nav>
  );
}
