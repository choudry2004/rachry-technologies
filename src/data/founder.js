import founderPhoto from '@/assets/profile.png';

import { SITE_URL } from './seo.js';

export const FOUNDER_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Rachry Technologies',
      url: `${SITE_URL}/`,
      founder: {
        '@id': `${SITE_URL}/about#founder`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/about#founder`,
      name: 'Choudry R',
      sameAs: ['https://www.linkedin.com/in/choudry-raj-9b2121268/'],
      image: new URL(founderPhoto, `${SITE_URL}/`).href,
      jobTitle: 'Founder',
      url: `${SITE_URL}/about`,
      worksFor: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
};
