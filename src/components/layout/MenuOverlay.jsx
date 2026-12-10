import { Link } from 'react-router-dom';

import logo from '@/assets/rachry-wordmark.webp';
import { Button, Modal } from '@/components/ui';
import { navigation } from '@/data/company.js';
import { navCopy as copy } from '@/data/navigation.js';
/** Full-screen, modal site navigation shared across pointer types. */
export function MenuOverlay({ open, onClose, first = 'services', onContact }) {
  const groups = first === 'company' ? ['company', 'services'] : ['services', 'company'];
  return (
    <Modal
      open={open}
      onClose={onClose}
      label={copy.menu}
      id="mobile-navigation"
      className="menu-panel"
      data-lenis-prevent=""
    >
      <div className="masthead menu-brand">
        <Link to="/" onClick={onClose}>
          <img src={logo} alt={copy.brand} width="424" height="113" />
        </Link>
        <button onClick={onClose} autoFocus>
          {copy.close}
        </button>
      </div>
      <div className="page-width">
        <div className="menu-columns">
          {groups.map((group) => (
            <section key={group} className="menu-group">
              <p className="type-eyebrow">{copy[group]}</p>
              {navigation[group].map((item, i) => (
                <Link style={{ '--order': i }} key={item.href} onClick={onClose} to={item.href}>
                  {item.label}
                </Link>
              ))}
            </section>
          ))}
        </div>
        <div className="studio-actions">
          <Link to="/" onClick={onClose}>
            {copy.home}
          </Link>
          <Link to="/contact" onClick={onContact}>
            {copy.contact}
          </Link>
          <Button as={Link} to="/contact" onClick={onContact}>
            {copy.cta}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
