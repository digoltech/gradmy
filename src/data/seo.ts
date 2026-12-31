export const SITE_URL = 'https://gradmy.academy';
export const BRAND_NAME = 'Gradmy';
export const LEGAL_NAME = 'Digol Technologies';
export const GST_NUMBER = '24AYXPV8434E1ZQ';
export const PHONE_DISPLAY = '+91 98796 62889';
export const PHONE_E164 = '+919879662889';
export const EMAIL = 'gradmy1@gmail.com';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'Gradmy — Practical skills academy in Anand, Gujarat';
export const LOGO_URL = `${SITE_URL}/gradmy-logo.jpg`;
export const LOGO_WIDTH = 1467;
export const LOGO_HEIGHT = 768;

export const SAME_AS = [
  'https://www.instagram.com/gradmy_/',
  'https://www.facebook.com/profile.php?id=61569656754781',
  'https://www.linkedin.com/company/gradmy-academy',
];

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Central Hub, 100 Feet Road, Indira Gandhi Marg',
  addressLocality: 'Anand',
  addressRegion: 'Gujarat',
  postalCode: '388001',
  addressCountry: 'IN',
};

export interface FaqItem {
  q: string;
  a: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface CourseSchemaInput {
  path: string;
  name: string;
  description: string;
  timeRequired: string;
  educationalLevel?: string;
}

export function canonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/+$/, '')}`;
}

export function organizationNode() {
  return {
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: BRAND_NAME,
    legalName: LEGAL_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: LOGO_WIDTH,
      height: LOGO_HEIGHT,
    },
    image: OG_IMAGE_URL,
    description:
      'Practical skills academy in Anand for digital marketing, software development, and AI, helping students and freshers build job-ready portfolios through hands-on training, live projects, and 1:1 mentorship.',
    telephone: PHONE_E164,
    email: EMAIL,
    taxID: GST_NUMBER,
    address: ADDRESS,
    areaServed: {
      '@type': 'City',
      name: 'Anand',
      containedInPlace: {
        '@type': 'State',
        name: 'Gujarat',
        containedInPlace: {
          '@type': 'Country',
          name: 'India',
        },
      },
    },
    parentOrganization: {
      '@type': 'Organization',
      name: LEGAL_NAME,
    },
    sameAs: SAME_AS,
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: BRAND_NAME,
    description: 'Practical skills academy in Anand for digital marketing, software development, and AI.',
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

export function breadcrumbNode(items: BreadcrumbItem[], pageUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function faqNode(items: FaqItem[], pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function courseNode(course: CourseSchemaInput) {
  const url = canonicalUrl(course.path);
  return {
    '@type': 'Course',
    '@id': `${url}#course`,
    name: course.name,
    description: course.description,
    url,
    provider: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    timeRequired: course.timeRequired,
    ...(course.educationalLevel ? { educationalLevel: course.educationalLevel } : {}),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      courseWorkload: course.timeRequired,
      location: {
        '@type': 'Place',
        name: 'Gradmy',
        address: ADDRESS,
      },
    },
  };
}

export function buildGraph(opts: {
  path: string;
  title: string;
  description: string;
  pageType?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  course?: CourseSchemaInput;
  extraNodes?: Record<string, unknown>[];
}) {
  const pageUrl = canonicalUrl(opts.path);
  const hasBreadcrumb = opts.breadcrumbs && opts.breadcrumbs.length > 0;
  const pageNode: Record<string, unknown> = {
    '@type': opts.pageType ?? 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: opts.course ? { '@id': `${pageUrl}#course` } : { '@id': ORG_ID },
    inLanguage: 'en-IN',
    ...(hasBreadcrumb ? { breadcrumb: { '@id': `${pageUrl}#breadcrumb` } } : {}),
  };

  const graph: Record<string, unknown>[] = [organizationNode(), websiteNode(), pageNode];
  if (hasBreadcrumb) graph.push(breadcrumbNode(opts.breadcrumbs!, pageUrl));
  if (opts.course) graph.push(courseNode(opts.course));
  if (opts.faqs && opts.faqs.length > 0) graph.push(faqNode(opts.faqs, pageUrl));
  if (opts.extraNodes) graph.push(...opts.extraNodes);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export const COURSE_LINKS = [
  { name: 'Social Media Marketing', path: '/courses/social-media-marketing', duration: '3 months (12 weeks)', file: 'src/pages/courses/social-media-marketing.astro' },
  { name: 'Performance Marketing', path: '/courses/performance-marketing', duration: '3 months (12 weeks)', file: 'src/pages/courses/performance-marketing.astro' },
  { name: 'Advanced Digital Marketing', path: '/courses/advanced-digital-marketing', duration: '6 months (24 weeks)', file: 'src/pages/courses/advanced-digital-marketing.astro' },
  { name: 'Frontend Development', path: '/courses/frontend-development', duration: '13 weeks', file: 'src/pages/courses/frontend-development.astro' },
  { name: 'Backend Development', path: '/courses/backend-development', duration: '14 weeks', file: 'src/pages/courses/backend-development.astro' },
  { name: 'Full Stack Development', path: '/courses/full-stack-development', duration: '26 weeks', file: 'src/pages/courses/full-stack-development.astro' },
  { name: 'Python Development', path: '/courses/python-development', duration: '1 month (4 weeks)', file: 'src/pages/courses/python-development.astro' },
  { name: 'AI Prompt Engineering and AI Skill Development', path: '/courses/ai-prompt-engineering', duration: '1 month (4 weeks)', file: 'src/pages/courses/ai-prompt-engineering.astro' },
];

export const SITE_PAGES = [
  { path: '/', file: 'src/pages/index.astro' },
  { path: '/about', file: 'src/pages/about.astro' },
  { path: '/playground', file: 'src/pages/playground.astro' },
  { path: '/terms', file: 'src/pages/terms.astro' },
  { path: '/privacy', file: 'src/pages/privacy.astro' },
  ...COURSE_LINKS.map((c) => ({ path: c.path, file: c.file })),
];
