/**
 * Post-build static prerenderer for Vision Cloud (React + Vite SPA).
 *
 * Generates a dedicated dist/<route>/index.html for every indexable route with:
 * - Unique <title>, <meta name="description">, <link rel="canonical">
 * - Matching Open Graph & Twitter/X Card tags
 * - Valid route-scoped JSON-LD (BreadcrumbList, Service, FAQPage)
 * - Semantic fallback HTML inside <div id="root"> so non-JS crawlers & AI answer engines
 *   receive complete H1, copy, FAQs, and internal links immediately on HTTP 200.
 *
 * Client-side React mounts cleanly via createRoot(), replacing the fallback HTML with
 * the full interactive application with zero hydration mismatch warnings.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://vision-cloud.vercel.app';
const ORG_ID = `${SITE_URL}/#organization`;
const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`
    }))
  };
}

function buildServiceSchema(name, serviceType, description, routePath) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: `${SITE_URL}${routePath}`,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: 'Thoothukudi' },
      { '@type': 'State', name: 'Tamil Nadu' },
      { '@type': 'Country', name: 'India' }
    ]
  };
}

function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };
}

const commonLinksHtml = `
  <nav aria-label="Primary Navigation">
    <a href="/">Home</a> |
    <a href="/services">Services</a> |
    <a href="/website-development-thoothukudi">Website Development</a> |
    <a href="/software-development-thoothukudi">Software Development</a> |
    <a href="/app-development-thoothukudi">Mobile App Development</a> |
    <a href="/ecommerce-development-thoothukudi">E-commerce Development</a> |
    <a href="/digital-solutions-thoothukudi">Digital Solutions</a> |
    <a href="/projects">Projects</a> |
    <a href="/faq">FAQ</a> |
    <a href="/contact">Contact</a>
  </nav>
`;

const coreFaqs = [
  {
    question: 'What services does Vision Cloud provide?',
    answer:
      'Vision Cloud provides custom software development, business website design and development, web application engineering, cross-platform mobile application development (iOS and Android), e-commerce website development, UI/UX design systems, cloud deployment and infrastructure, AI workflow integrations, and technical consulting.'
  },
  {
    question: 'Does Vision Cloud develop websites in Thoothukudi?',
    answer:
      'Yes. Vision Cloud serves businesses and organizations in Thoothukudi, across Tamil Nadu, and remotely throughout India, designing and developing responsive business websites, service portals, and custom web applications tailored to each organization’s goals.'
  },
  {
    question: 'Does Vision Cloud build custom business software?',
    answer:
      'Yes. We engineer custom business software, internal operational tools, booking and logistics systems, ERP-style dashboards, and API-driven backend platforms built around your specific workflows and data requirements.'
  },
  {
    question: 'Can Vision Cloud develop mobile applications?',
    answer:
      'Yes. Vision Cloud develops cross-platform mobile applications for both iOS and Android using modern frameworks such as React Native and Expo, including offline-capable workflows, push notifications, and secure API integration.'
  },
  {
    question: 'Does Vision Cloud provide e-commerce website development?',
    answer:
      'Yes. We build custom e-commerce websites and online storefronts with responsive product catalogs, cart and checkout workflows, inventory management dashboards, and payment gateway integration options tailored to your business model.'
  },
  {
    question: 'How can businesses contact Vision Cloud?',
    answer:
      'Businesses can contact Vision Cloud by calling or messaging on WhatsApp at +91 90872 40937, emailing ind.visioncloud@gmail.com, or submitting a project enquiry through our Contact page at https://vision-cloud.vercel.app/contact.'
  },
  {
    question: 'What is the process for starting a website development project?',
    answer:
      'You start by sharing your business goals, required pages, and features through our Contact form, WhatsApp, or email. We then hold a technical discovery discussion, prepare a clear scope and milestone roadmap, design responsive layouts for review, build and test the website, and deploy it live with launch support.'
  },
  {
    question: 'Does Vision Cloud provide ongoing technical support?',
    answer:
      'Yes. After launch, Vision Cloud offers ongoing technical support and maintenance arrangements covering bug fixes, dependency and security updates, performance monitoring, and iterative feature enhancements based on agreed scope.'
  }
];

const routes = [
  {
    path: '/services',
    title: 'Engineering & Software Services in Thoothukudi | Vision Cloud',
    description:
      'Software development, website development, mobile apps, e-commerce platforms, cloud solutions, UI/UX design, and technical consulting in Thoothukudi, Tamil Nadu.',
    h1: 'Purpose-Built Software Engineering for Scale and Speed.',
    body: 'Vision Cloud provides custom software engineering, web application development, mobile apps, cloud infrastructure, UI/UX design systems, AI workflows, and technical consulting for businesses in Thoothukudi and across Tamil Nadu.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Engineering Services', path: '/services' }
    ]
  },
  {
    path: '/website-development-thoothukudi',
    title: 'Website Development Company in Thoothukudi | Vision Cloud',
    description:
      'Independent website development in Thoothukudi, Tamil Nadu. Vision Cloud builds fast, mobile-first business websites, service portals, and SEO-ready web platforms.',
    h1: 'Website Development in Thoothukudi Built for Speed and Clarity.',
    body: 'Vision Cloud designs and engineers custom, mobile-first business websites and web applications for organizations in Thoothukudi and across Tamil Nadu. Contact +91 90872 40937 or ind.visioncloud@gmail.com to start your website project.',
    serviceType: 'Website Development',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Website Development in Thoothukudi', path: '/website-development-thoothukudi' }
    ],
    faqs: [
      {
        question: 'Does Vision Cloud build mobile-friendly websites for businesses in Thoothukudi?',
        answer:
          'Yes. Every website we develop is built mobile-first, ensuring clean layouts, readable typography, and fast navigation across smartphones, tablets, and desktop browsers.'
      },
      {
        question: 'Are your websites prepared for Google Search indexing?',
        answer:
          'Yes. We include semantic HTML headings, unique page titles and meta descriptions, canonical URLs, XML sitemaps, robots.txt configuration, and structured data aligned with visible page content.'
      }
    ]
  },
  {
    path: '/software-development-thoothukudi',
    title: 'Software Development Company in Thoothukudi | Vision Cloud',
    description:
      'Custom software development in Thoothukudi, Tamil Nadu. Vision Cloud builds scalable backend systems, business automation tools, booking platforms, and APIs.',
    h1: 'Custom Software Development in Thoothukudi.',
    body: 'Vision Cloud engineers reliable backend systems, operational dashboards, booking platforms, and tailored business software for teams in Thoothukudi and across Tamil Nadu.',
    serviceType: 'Custom Software Development',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Custom Software Development in Thoothukudi', path: '/software-development-thoothukudi' }
    ],
    faqs: [
      {
        question: 'When should a business choose custom software over ready-made SaaS?',
        answer:
          'Custom software is most valuable when your business has specific operational workflows, unique data reporting needs, or integration requirements that standard SaaS tools cannot support cleanly without workarounds.'
      },
      {
        question: 'Who owns the source code built by Vision Cloud?',
        answer:
          'Upon milestone completion and agreed handover, clients receive full ownership of the custom source code, database schemas, and documentation produced for their project.'
      }
    ]
  },
  {
    path: '/app-development-thoothukudi',
    title: 'Mobile App Development in Thoothukudi | Vision Cloud',
    description:
      'Mobile app development in Thoothukudi, Tamil Nadu. Vision Cloud builds responsive iOS and Android applications using React Native with secure cloud APIs.',
    h1: 'Mobile App Development in Thoothukudi for iOS & Android.',
    body: 'Vision Cloud engineers cross-platform mobile applications for Android and iOS using React Native and Expo, with offline-capable workflows and secure cloud API integration.',
    serviceType: 'Mobile Application Development',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Mobile Application Development in Thoothukudi', path: '/app-development-thoothukudi' }
    ],
    faqs: [
      {
        question: 'Does Vision Cloud build apps for both Android and iOS?',
        answer:
          'Yes. Using cross-platform frameworks like React Native and Expo, we build mobile applications that compile for both Android and iOS while sharing core business logic.'
      },
      {
        question: 'Can a mobile app connect to our existing website or database?',
        answer:
          'Yes. We design or integrate secure APIs so your mobile app, website, and admin dashboard share consistent data in real time.'
      }
    ]
  },
  {
    path: '/ecommerce-development-thoothukudi',
    title: 'E-commerce Website Development in Thoothukudi | Vision Cloud',
    description:
      'Custom e-commerce website development in Thoothukudi, Tamil Nadu. Vision Cloud builds fast online stores with product catalogs, checkout flows, and inventory tools.',
    h1: 'E-commerce Website Development in Thoothukudi.',
    body: 'Vision Cloud builds responsive online storefronts with mobile-first product catalogs, cart and checkout workflows, inventory dashboards, and payment integration options for businesses in Thoothukudi and India.',
    serviceType: 'E-commerce Website Development',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'E-commerce Website Development in Thoothukudi', path: '/ecommerce-development-thoothukudi' }
    ],
    faqs: [
      {
        question: 'Can Vision Cloud build an e-commerce site tailored for mobile shoppers?',
        answer:
          'Yes. We design storefront navigation, product galleries, filters, and checkout screens specifically for fast, comfortable use on smartphones as well as desktops.'
      },
      {
        question: 'Can the store support both online payments and direct WhatsApp orders?',
        answer:
          'Yes. Depending on your sales process, we can integrate payment gateway checkout flows, direct WhatsApp order summaries, or a combination of both.'
      }
    ]
  },
  {
    path: '/digital-solutions-thoothukudi',
    title: 'Digital Solutions & IT Services in Thoothukudi | Vision Cloud',
    description:
      'Independent digital solutions and IT engineering services in Thoothukudi, Tamil Nadu: cloud deployment, UI/UX design, AI workflow automation, and technical consulting.',
    h1: 'Digital Solutions & IT Services in Thoothukudi.',
    body: 'Vision Cloud provides cloud infrastructure, UI/UX design systems, practical AI and workflow automation, and independent technical consulting for businesses in Thoothukudi and Tamil Nadu.',
    serviceType: 'Digital Solutions and IT Services',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Digital Solutions and IT Services in Thoothukudi', path: '/digital-solutions-thoothukudi' }
    ],
    faqs: [
      {
        question: 'What IT and digital solutions does Vision Cloud offer in Thoothukudi?',
        answer:
          'We offer website development, custom software engineering, mobile app development, e-commerce platforms, cloud deployment, UI/UX design, AI workflow automation, and technical consulting.'
      },
      {
        question: 'Do you work only in Thoothukudi or remotely as well?',
        answer:
          'We prioritize serving businesses in Thoothukudi and Tamil Nadu while operating as a flexible independent engineering studio able to collaborate remotely with clients across India.'
      }
    ]
  },
  {
    path: '/about',
    title: 'About Vision Cloud | Independent Digital Engineering',
    description:
      'Learn about Vision Cloud, an independent digital engineering brand building reliable software, modern websites, and scalable digital systems.',
    h1: 'About Vision Cloud.',
    body: 'Vision Cloud is an independent digital engineering brand serving Thoothukudi, Tamil Nadu, and India with reliable software, professional websites, mobile apps, and cloud solutions.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' }
    ]
  },
  {
    path: '/team',
    title: 'Team & Engineering Leadership | Vision Cloud',
    description:
      'Meet the engineering leadership and technical architects behind Vision Cloud.',
    h1: 'Vision Cloud Team & Leadership.',
    body: 'Meet the independent architects and engineers leading server systems, frontend design architecture, and mobile platforms at Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Team', path: '/team' }
    ]
  },
  {
    path: '/team/kesevean-m',
    title: 'Mr. Kesevean M — CTO & Full-Stack Architect | Vision Cloud',
    description: 'Profile of Mr. Kesevean M, Chief Technology Officer & Full-Stack Architect at Vision Cloud.',
    h1: 'Mr. Kesevean M',
    body: 'Chief Technology Officer & Full-Stack Architect focusing on core architecture and server engineering at Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Team', path: '/team' },
      { name: 'Mr. Kesevean M', path: '/team/kesevean-m' }
    ]
  },
  {
    path: '/team/keerthi-kannan-s',
    title: 'Mr. Keerthi Kannan S — Lead Software Architect | Vision Cloud',
    description: 'Profile of Mr. Keerthi Kannan S, Lead Software Architect & Innovation Strategist at Vision Cloud.',
    h1: 'Mr. Keerthi Kannan S',
    body: 'Lead Software Architect & Innovation Strategist focusing on systems architecture and advanced solutions at Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Team', path: '/team' },
      { name: 'Mr. Keerthi Kannan S', path: '/team/keerthi-kannan-s' }
    ]
  },
  {
    path: '/team/vignesh-v',
    title: 'Mr. Vignesh V — Design Director & Principal Frontend Architect | Vision Cloud',
    description: 'Profile of Mr. Vignesh V, Design Director & Principal Frontend Architect at Vision Cloud.',
    h1: 'Mr. Vignesh V',
    body: 'Design Director & Principal Frontend Architect focusing on UI/UX architecture and frontend engineering at Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Team', path: '/team' },
      { name: 'Mr. Vignesh V', path: '/team/vignesh-v' }
    ]
  },
  {
    path: '/team/govindha-rajan-k',
    title: 'Mr. Govindha Rajan K — Mobile Engineering Lead | Vision Cloud',
    description: 'Profile of Mr. Govindha Rajan K, Mobile Engineering Lead & Client Platforms Architect at Vision Cloud.',
    h1: 'Mr. Govindha Rajan K',
    body: 'Mobile Engineering Lead & Client Platforms Architect focusing on mobile client applications and device platforms at Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Team', path: '/team' },
      { name: 'Mr. Govindha Rajan K', path: '/team/govindha-rajan-k' }
    ]
  },
  {
    path: '/products',
    title: 'Products & Digital Platforms | Vision Cloud',
    description: 'Explore digital products and software platforms engineered by Vision Cloud.',
    h1: 'Vision Cloud Product Portfolio.',
    body: 'Explore digital platforms, software products, and engineering tools developed by Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' }
    ]
  },
  {
    path: '/projects',
    title: 'Engineering Projects & Work | Vision Cloud',
    description: 'Explore authentic software implementations, commercial web platforms, mobile applications, and infrastructure initiatives built by Vision Cloud.',
    h1: 'Engineering Projects & Work.',
    body: 'Commercial web platforms, booking systems, mobile applications, and infrastructure initiatives engineered by Vision Cloud.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' }
    ]
  },
  {
    path: '/process',
    title: 'Engineering Process | Vision Cloud',
    description: 'How Vision Cloud delivers software and websites through a clear, milestone-driven engineering process.',
    h1: 'Our Engineering Process.',
    body: 'Vision Cloud delivers reliable websites, apps, and software through structured discovery, design, iterative development, testing, deployment, and ongoing support.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Process', path: '/process' }
    ]
  },
  {
    path: '/innovation-lab',
    title: 'Innovation Lab & R&D | Vision Cloud',
    description: 'Technical research, architecture experiments, and emerging software paradigms explored by Vision Cloud.',
    h1: 'Vision Cloud Innovation Lab.',
    body: 'Research, prototypes, and technical evaluations exploring reliable modern software engineering patterns.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Innovation Lab', path: '/innovation-lab' }
    ]
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions | Vision Cloud',
    description:
      'Answers to common questions about Vision Cloud’s website development, custom software, mobile apps, e-commerce, Thoothukudi service coverage, contact details, and ongoing support.',
    h1: 'Frequently Asked Questions.',
    body: 'Clear answers about Vision Cloud services, website development in Thoothukudi, custom software, mobile apps, e-commerce, contact details, project process, and ongoing support.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' }
    ],
    faqs: coreFaqs
  },
  {
    path: '/contact',
    title: 'Contact Vision Cloud | Project Enquiry & WhatsApp Desk',
    description:
      'Contact Vision Cloud for website, software, and mobile app development in Thoothukudi. Call or WhatsApp +91 90872 40937 or email ind.visioncloud@gmail.com.',
    h1: 'Contact Vision Cloud.',
    body: 'Start a project enquiry with Vision Cloud. Phone / WhatsApp: +91 90872 40937. Email: ind.visioncloud@gmail.com. Serving Thoothukudi, Tamil Nadu, and India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' }
    ]
  }
];

let count = 0;

for (const route of routes) {
  const canonical = `${SITE_URL}${route.path}`;
  let html = template;

  // Title
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(route.title)}</title>`);

  // Meta description
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );

  // Canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );

  // Open Graph
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );

  // Twitter
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  // Build route-specific JSON-LD scripts
  const schemas = [];
  if (route.breadcrumbs) {
    schemas.push({ id: 'breadcrumb', data: buildBreadcrumbSchema(route.breadcrumbs) });
  }
  if (route.serviceType) {
    schemas.push({
      id: `service-${route.path.slice(1)}`,
      data: buildServiceSchema(
        `${route.serviceType} in Thoothukudi`,
        route.serviceType,
        route.description,
        route.path
      )
    });
  }
  if (route.faqs && route.faqs.length > 0) {
    schemas.push({
      id: route.path === '/faq' ? 'faq-page' : `faq-${route.path.slice(1)}`,
      data: buildFaqSchema(route.faqs)
    });
  }

  const schemaTags = schemas
    .map(
      (s) =>
        `    <script id="ld-json-${escapeHtml(s.id)}" type="application/ld+json">${JSON.stringify(s.data)}</script>`
    )
    .join('\n');

  if (schemaTags) {
    html = html.replace('</head>', `${schemaTags}\n  </head>`);
  }

  // Inject clean semantic fallback inside #root for non-JS crawlers & AI answer engines
  const faqHtml =
    route.faqs && route.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${route.faqs
          .map((f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`)
          .join('')}</section>`
      : '';

  const fallbackHtml = `<div id="root"><main style="max-width:860px;margin:2rem auto;padding:1.5rem;font-family:Manrope,system-ui,sans-serif;color:#302722;"><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.body)}</p>${faqHtml}<p>Contact: <a href="tel:+919087240937">+91 90872 40937</a> · <a href="mailto:ind.visioncloud@gmail.com">ind.visioncloud@gmail.com</a></p>${commonLinksHtml}</main></div>`;

  html = html.replace('<div id="root"></div>', fallbackHtml);

  const outDir = path.join(DIST_DIR, route.path.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  count += 1;
}

console.log(`[prerender] Generated ${count} static route HTML files in dist/`);
