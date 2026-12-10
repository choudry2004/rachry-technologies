import { company } from '../data/company.js';
import { SITE_URL } from '../data/seo.js';

export function createPageSchema({ title, description, path, noindex = false }) {
  const organization = `${SITE_URL}/#organization`;
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organization,
        name: company.name,
        legalName: company.legalName,
        description: company.positioning,
        foundingDate: company.incorporationDate,
        identifier: { '@type': 'PropertyValue', propertyID: 'CIN', value: company.cin },
        address: company.postalAddress,
        url: `${SITE_URL}/`,
        email: company.email,
        telephone: company.phone,
        logo: `${SITE_URL}/social-preview.png`,
        sameAs: company.socialProfiles,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer enquiries',
          telephone: company.phone,
          email: company.email,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: company.name,
        url: `${SITE_URL}/`,
        inLanguage: 'en-IN',
        publisher: { '@id': organization },
      },
      {
        '@type': path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': organization },
        ...(path === '/' || noindex ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      },
      ...(path.startsWith('/services/')
        ? [
            {
              '@type': 'Service',
              name: title.split('|')[0].trim(),
              url,
              description,
              provider: { '@id': organization },
            },
          ]
        : []),
      ...(path === '/' || noindex
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: title.split('|')[0].trim(), item: url },
              ],
            },
          ]),
    ],
  };
}
