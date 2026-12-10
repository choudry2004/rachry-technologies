import { Link, useLocation } from 'react-router-dom';

import { scrollBehavior } from '@/components/animations/useMotionScroll.js';
import {
  Button as UiButton,
  Heading as UiHeading,
  Icon as UiIcon,
  Text as UiText,
} from '@/components/ui';
import { company } from '@/data/company.js';
import { CONTACT_INFO, QUICK_LINKS, SOCIAL_LINKS } from '@/data/copy/footer.js';
import { copy } from '@/data/copy/footer.js';

function Footer() {
  const { pathname } = useLocation();
  const isOnContactPage = pathname === '/contact';

  const handleContactClick = (e) => {
    if (isOnContactPage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-paper">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <div className="grid gap-10 text-left sm:grid-cols-[1.1fr_1fr_1fr] sm:gap-8 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-16">
          <div>
            <Link to="/" className="type-subheading font-bold tracking-tight text-ink">
              {copy.rachryTechnologies}
            </Link>

            <UiText className="type-body mt-4 max-w-sm text-muted sm:mt-5">
              {company.tagline}
            </UiText>

            <p className="type-small mt-3 max-w-md text-muted sm:mt-4">{company.positioning}</p>

            <p className="type-small mt-4 text-muted">
              {company.legalName}
              <br />
              <span className="break-all">
                {copy.cin}
                {company.cin}
              </span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex min-h-10 gap-2 px-3 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-accent/40 hover:text-accent"
                >
                  <UiIcon symbol={social.icon} aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <UiHeading as="h3" className="type-eyebrow uppercase tracking-[0.2em] text-ink">
              {copy.quickLinks}
            </UiHeading>

            <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:gap-4">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="type-small w-fit text-muted transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <UiHeading as="h3" className="type-eyebrow uppercase tracking-[0.2em] text-ink">
              {copy.contact}
            </UiHeading>

            <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:gap-4">
              {CONTACT_INFO.map((info) => {
                const Icon = info.icon;
                const content = (
                  <span className="type-small flex items-start gap-3 text-muted transition-colors duration-300 hover:text-ink">
                    <UiIcon symbol={Icon} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <span className="break-words">{info.value}</span>
                  </span>
                );
                return info.href ? (
                  <a key={info.value} href={info.href} className="w-fit">
                    {content}
                  </a>
                ) : (
                  <div key={info.value} className="w-fit">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-invite mt-12 border-t border-line pt-8 sm:mt-20 sm:pt-10">
          <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="type-eyebrow uppercase tracking-[0.2em] text-ink">{copy.letSTalk}</p>

              <p className="type-small mt-3 text-muted">{copy.haveAProjectInMindLetS}</p>
            </div>

            <UiButton
              as={Link}
              to="/contact"
              onClick={handleContactClick}
              className="type-control inline-flex w-fit items-center gap-2 rounded-full bg-tint px-5 py-2.5 text-ink transition-all duration-300 hover:scale-105 sm:px-6 sm:py-3"
            >
              {copy.bookAFreeConsultation}
            </UiButton>
          </div>
        </div>

        <div className="type-small mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:mt-10 md:flex-row md:items-center md:justify-between">
          <p className="text-muted">
            {copy.item2026}
            {company.legalName}
            {copy.allRightsReserved}
          </p>

          <div className="flex gap-6">
            <Link
              to="/privacy-policy"
              className="text-muted transition-colors duration-300 hover:text-ink"
            >
              {copy.privacyPolicy}
            </Link>

            <Link
              to="/terms-conditions"
              className="text-muted transition-colors duration-300 hover:text-ink"
            >
              {copy.termsConditions}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
