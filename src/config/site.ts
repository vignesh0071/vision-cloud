/**
 * Centralized Vision Cloud site, brand, and SEO identity configuration.
 * Only verified business details are included — no fabricated address, ratings, or credentials.
 */
export const SITE_URL = 'https://visioncloud.co.in';
export const SITE_NAME = 'VISION CLOUD';
export const SITE_NAME_TITLE = 'Vision Cloud';
export const SITE_TAGLINE = 'Independent Digital Engineering';
export const SITE_POSITIONING = 'Engineering Digital Experiences That Move Business Forward.';
export const SITE_DESCRIPTION =
  'Vision Cloud is an independent digital engineering brand in Thoothukudi, Tamil Nadu building reliable software, custom websites, mobile apps, e-commerce platforms, and cloud solutions.';
export const SITE_LOCALE = 'en_IN';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/vision-hero-mocha.jpg`;
export const DEFAULT_OG_IMAGE_WIDTH = '1376';
export const DEFAULT_OG_IMAGE_HEIGHT = '768';
export const DEFAULT_OG_IMAGE_ALT = 'Vision Cloud — Independent Digital Engineering architectural studio visual';
/** Add only verified official profile URLs (LinkedIn, GitHub, Instagram, Google Business Profile). */
export const VERIFIED_SAME_AS: readonly string[] = [];
export const LOGO_URL = `${SITE_URL}/images/logo-dark.png`;
export const PRIMARY_CITY = 'Thoothukudi';
export const PRIMARY_REGION = 'Tamil Nadu';
export const PRIMARY_COUNTRY = 'India';
export const CONTACT_PHONE_E164 = '+919087240937';
export const CONTACT_PHONE_DISPLAY = '+91 90872 40937';
export const CONTACT_EMAIL = 'ind.visioncloud@gmail.com';

export function buildCanonicalUrl(pathname: string): string {
  const cleanPath = pathname.split('?')[0].split('#')[0];
  if (!cleanPath || cleanPath === '/') {
    return `${SITE_URL}/`;
  }
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: SITE_NAME_TITLE,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 264
    },
    image: DEFAULT_OG_IMAGE,
    description: SITE_DESCRIPTION,
    slogan: SITE_POSITIONING,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_E164,
    areaServed: [
      { '@type': 'City', name: 'Thoothukudi', alternateName: 'Tuticorin' },
      { '@type': 'City', name: 'Tiruchendur' },
      { '@type': 'City', name: 'Kovilpatti' },
      { '@type': 'City', name: 'Sathankulam' },
      { '@type': 'City', name: 'Srivaikuntam' },
      { '@type': 'City', name: 'Kayalpattinam' },
      { '@type': 'City', name: 'Arumuganeri' },
      { '@type': 'City', name: 'Nazareth' },
      { '@type': 'City', name: 'Ettayapuram' },
      { '@type': 'City', name: 'Vilathikulam' },
      { '@type': 'City', name: 'Ottapidaram' },
      { '@type': 'City', name: 'Tirunelveli' },
      { '@type': 'City', name: 'Palayamkottai' },
      { '@type': 'City', name: 'Tenkasi' },
      { '@type': 'State', name: PRIMARY_REGION },
      { '@type': 'Country', name: PRIMARY_COUNTRY }
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_PHONE_E164,
        email: CONTACT_EMAIL,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Tamil']
      }
    ],
    knowsAbout: [
      'Website Development',
      'Custom Software Development',
      'Mobile Application Development',
      'E-commerce Website Development',
      'Web Application Development',
      'Cloud Solutions',
      'UI/UX Design',
      'Digital Solutions'
    ],
    ...(VERIFIED_SAME_AS.length > 0 ? { sameAs: [...VERIFIED_SAME_AS] } : {})
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: SITE_NAME_TITLE,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-IN',
    publisher: {
      '@id': ORGANIZATION_ID
    }
  };
}

export interface PersonSchemaInput {
  name: string;
  jobTitle: string;
  description: string;
  path: string;
  knowsAbout: string[];
}

export function buildPersonSchema(input: PersonSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: input.name,
    jobTitle: input.jobTitle,
    description: input.description,
    url: buildCanonicalUrl(input.path),
    knowsAbout: input.knowsAbout,
    worksFor: {
      '@id': ORGANIZATION_ID
    }
  };
}

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path)
    }))
  };
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string;
}

export function buildServiceSchema(input: ServiceSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: buildCanonicalUrl(input.path),
    provider: {
      '@id': ORGANIZATION_ID
    },
    areaServed: [
      {
        '@type': 'City',
        name: input.areaServed || PRIMARY_CITY
      },
      {
        '@type': 'State',
        name: PRIMARY_REGION
      },
      {
        '@type': 'Country',
        name: PRIMARY_COUNTRY
      }
    ]
  };
}

export interface FAQSchemaItem {
  question: string;
  answer: string;
}

export function buildFAQSchema(items: FAQSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}
