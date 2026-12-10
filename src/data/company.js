// Business facts supplied by the owner; keep development status explicit.
export const company = {
  name: 'Rachry Technologies',
  legalName: 'Rachry Technologies Private Limited',
  cin: 'U62011TN2026PTC201138',
  incorporationDate: '2026-12-08',
  incorporationDateLabel: '8 December 2026',
  registeredOffice:
    'No. 19/35, FD 196, First Floor, Mount Road, Little Mount, Chennai, Tamil Nadu - 600015, India',
  postalAddress: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 19/35, FD 196, First Floor, Mount Road, Little Mount',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600015',
    addressCountry: 'IN',
  },
  tagline: 'Build. Grow. Learn.',
  positioning:
    'Software development, digital campus solutions for schools, and practical internships, alongside our own products in development.',
  introduction:
    'Rachry Technologies develops software for businesses and helps schools move towards a digital campus. We also improve business online presence through websites, design and digital marketing, provide practical internships, and develop our own digital products. Project scope, deliverables and timelines are agreed around each requirement.',
  email: 'team@rachrytechnolgies.in',
  phone: '+91 95665 69612',
  phoneHref: 'tel:+919566569612',
  emailHref: 'mailto:team@rachrytechnolgies.in',
  whatsappHref: 'https://wa.me/919566569612',
  socialProfiles: [
    'https://www.instagram.com/rachary_tech/',
    'https://www.linkedin.com/company/rachry-technologies/',
  ],
  location: 'Chennai, Tamil Nadu, India',
};

// These are descriptive categories, not final product names. Do not add launch
// links, features, release dates or availability claims until the owner confirms.
export const productDirections = [
  {
    id: 'interactive-web',
    category: 'Interactive web products',
    status: 'In development',
    description:
      'We are developing our own interactive web experiences. Product names and launch details are not yet final.',
  },
  {
    id: 'aptitude-learning',
    category: 'Aptitude learning platform',
    status: 'In development',
    description:
      'We are developing a platform for aptitude learning. Its name, features and launch details will be shared when confirmed.',
  },
];

export const navigation = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Strategy', href: '/our-strategy' },
  ],
  services: [
    { label: 'Software & IT Solutions', href: '/services/software-it' },
    { label: 'Creative & Design Solutions', href: '/services/creative-design' },
    { label: 'Digital Marketing', href: '/services/digital-marketing' },
    { label: 'Student Opportunities & Career', href: '/services/student-zone' },
  ],
};
