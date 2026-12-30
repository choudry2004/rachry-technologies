import { Check, FileText } from 'lucide-react';

import MotionTitle from '@/components/animations/MotionTitle.jsx';
import { scrollToId } from '@/components/sections/internship-page/support.js';
import { Icon as UiIcon, Text as UiText } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { DOMAINS, HERO_TRUST_POINTS } from '@/data/internship.js';
import {
  APPLICATIONS_STATUS,
  INTERNSHIP_PLANS,
  PROGRAM_NAME,
} from '@/features/internship/config.js';
import PrimaryButton from '@/features/internship/PrimaryButton.jsx';
export default function Hero({ onApply, onExplore }) {
  return (
    <section className="program-chapter" data-stage="">
      <div className="relative z-10 min-w-0">
        <p className="type-eyebrow mb-5 uppercase tracking-[0.2em] text-accent sm:mb-6 sm:tracking-[0.3em]">
          {PROGRAM_NAME} 2027
        </p>

        <MotionTitle className="tracking-tight text-ink">
          {copy.buildSkills}
          <br />
          {copy.buildProjects}
          <br />
          <span className="text-accent">{copy.buildYourCareer}</span>
        </MotionTitle>

        <UiText className="type-body mx-auto mt-6 max-w-2xl text-muted sm:mt-8">
          {APPLICATIONS_STATUS}
          {copy.aPracticalVirtualInternshipProgramDesignedFor}
        </UiText>
        <div className="program-actions">
          <PrimaryButton onClick={onApply}>{copy.applyForInternship}</PrimaryButton>
          <button
            type="button"
            onClick={onExplore}
            className="type-control rounded-full border border-line px-7 text-ink transition hover:bg-canvas"
          >
            {copy.exploreProgram}
          </button>
        </div>

        <ul className="program-perks">
          {HERO_TRUST_POINTS.map((point) => (
            <li key={point} className="type-small flex items-center gap-2 text-muted">
              <UiIcon symbol={Check} className="shrink-0" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <aside className="program-overview" aria-label="Internship overview">
        <div className="program-overview-top">
          <p className="type-eyebrow uppercase tracking-wider">Program overview</p>
          <div aria-hidden="true" className="program-mosaic">
            {DOMAINS.map(({ name }) => (
              <i key={name} />
            ))}
          </div>
        </div>
        <button type="button" onClick={() => scrollToId('domains')} className="program-browse">
          Explore {DOMAINS.length} domains
        </button>
        <dl>
          {INTERNSHIP_PLANS.map(({ duration, fee }) => (
            <div key={duration}>
              <dt>{duration}</dt>
              <dd>{fee}</dd>
            </div>
          ))}
        </dl>
        <a href="/internship-guide-2027.pdf" download className="program-guide">
          <FileText aria-hidden="true" size={23} />
          <span>Download 2027 guide</span>
          <small>PDF</small>
        </a>
      </aside>
    </section>
  );
}
