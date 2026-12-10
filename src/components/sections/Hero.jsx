import { Link } from 'react-router-dom';

import { Parallax } from '@/components/animations';
import MotionTitle from '@/components/animations/MotionTitle.jsx';
import Sculpture from '@/components/animations/Sculpture.jsx';
import { Button } from '@/components/ui';
import { company } from '@/data/company.js';
import { copy } from '@/data/copy/hero.js';
import { heroCopy } from '@/data/home.js';

export default function Hero() {
  return (
    <Parallax as="section" id="home" className="studio-hero">
      <div className="studio-wrap">
        <div className="studio-main">
          <div className="studio-copy">
            <p className="studio-byline">{company.name}</p>
            <MotionTitle className="studio-title">
              {copy.build}
              <em>{copy.grow}</em>
              <br />
              {copy.learn}
            </MotionTitle>
            <p className="studio-description">{heroCopy.introduction}</p>
            <div className="studio-actions">
              <Button as="a" className="studio-button" href="#services">
                {heroCopy.primaryLabel}
              </Button>
              <Link className="studio-link" to="/contact">
                {heroCopy.secondaryLabel}
              </Link>
            </div>
          </div>
          <figure className="specimen">
            <Sculpture />
            <figcaption className="plate-caption">
              <span>{company.name}</span>
              <span>{copy.item0103}</span>
            </figcaption>
          </figure>
        </div>
        <div className="studio-index">
          <Link to="/services/software-it">
            <span className="index-number" aria-hidden="true">
              {copy.item01}
            </span>
            {copy.softwareDevelopment}
          </Link>
          <Link to="/services/digital-marketing">
            <span className="index-number" aria-hidden="true">
              {copy.item02}
            </span>
            {copy.digitalMarketing}
          </Link>
          <Link to="/internship">
            <span className="index-number" aria-hidden="true">
              {copy.item03}
            </span>
            {copy.internships}
          </Link>
        </div>
      </div>
    </Parallax>
  );
}
