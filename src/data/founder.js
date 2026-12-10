import founderPhoto from '@/assets/profile.png';
export const FOUNDER_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://rachrytechnolgies.in/#organization',
      name: 'Rachry Technologies',
      url: 'https://rachrytechnolgies.in/',
      founder: {
        '@id': 'https://rachrytechnolgies.in/about#founder',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://rachrytechnolgies.in/about#founder',
      name: 'Choudry R',
      sameAs: ['https://www.linkedin.com/in/choudry-raj-9b2121268/'],
      image: new URL(founderPhoto, 'https://rachrytechnolgies.in/').href,
      jobTitle: 'Founder',
      url: 'https://rachrytechnolgies.in/about',
      worksFor: {
        '@id': 'https://rachrytechnolgies.in/#organization',
      },
    },
  ],
};
