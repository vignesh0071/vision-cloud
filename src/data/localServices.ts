export interface LocalServicePageData {
  slug: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  badge: string;
  h1Prefix: string;
  h1Highlight: string;
  h1Suffix?: string;
  intro: string;
  contactServiceParam: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  offeringsTitle: string;
  offerings: Array<{
    title: string;
    description: string;
  }>;
  whoItHelpsTitle: string;
  whoItHelps: string[];
  technologies: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedSlugs: string[];
}

export const localServicesData: LocalServicePageData[] = [
  {
    slug: 'website-development-thoothukudi',
    path: '/website-development-thoothukudi',
    metaTitle: 'Website Development Company in Thoothukudi | Vision Cloud',
    metaDescription:
      'Independent website development in Thoothukudi, Tamil Nadu. Vision Cloud builds fast, mobile-first business websites, service portals, and SEO-ready web platforms.',
    serviceType: 'Website Development',
    badge: 'WEBSITE DEVELOPMENT · THOOTHUKUDI',
    h1Prefix: 'Website Development in',
    h1Highlight: 'Thoothukudi',
    h1Suffix: 'Built for Speed and Clarity.',
    intro:
      'Vision Cloud designs and engineers custom, mobile-first business websites and web applications for organizations in Thoothukudi and across Tamil Nadu. Every site is structured for clean user experience, search engine discoverability, and dependable performance.',
    contactServiceParam: 'Website Design and Development',
    overviewTitle: 'Modern Websites Engineered Around Real Business Goals',
    overviewParagraphs: [
      'A business website is often the first place potential customers evaluate your credibility, services, and contact details. Rather than relying on bloated templates that load slowly on mobile networks, Vision Cloud builds clean, maintainable websites using modern frontend architecture.',
      'We serve local businesses, service providers, startups, and growing enterprises in Thoothukudi as well as clients remotely across Tamil Nadu and India. Each project begins with clear page structure, mobile-first responsiveness, semantic HTML hierarchy, and practical conversion paths such as direct WhatsApp, phone, and email enquiries.'
    ],
    offeringsTitle: 'What Our Website Development Covers',
    offerings: [
      {
        title: 'Business & Corporate Websites',
        description:
          'Custom-designed company websites that clearly present your brand identity, services, portfolio, and direct contact options on desktop and mobile.'
      },
      {
        title: 'Web Application Development',
        description:
          'Interactive portals, booking systems, client dashboards, and internal tools built with React, TypeScript, and reliable backend APIs.'
      },
      {
        title: 'Technical SEO & Core Web Vitals Setup',
        description:
          'Semantic heading hierarchy, clean URL structures, metadata, canonical tags, XML sitemaps, structured data, and optimized asset loading.'
      },
      {
        title: 'Redesign & Performance Modernization',
        description:
          'Upgrading slow or outdated websites to responsive, accessible architectures with improved mobile usability and clearer navigation.'
      }
    ],
    whoItHelpsTitle: 'Organizations We Build Websites For',
    whoItHelps: [
      'Local service businesses in Thoothukudi seeking stronger online visibility',
      'Logistics, transport, and commercial operators needing customer-facing portals',
      'Startups and independent brands launching their first digital presence',
      'Established businesses replacing outdated static pages with modern web platforms'
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'Vite', 'Node.js', 'PostgreSQL', 'WCAG 2.1 AA'],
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
      },
      {
        question: 'How do we get started on a website project with Vision Cloud?',
        answer:
          'You can reach us on WhatsApp or call +91 90872 40937, email ind.visioncloud@gmail.com, or submit your project brief on our Contact page. We review your goals and share a clear scope and milestone plan.'
      }
    ],
    relatedSlugs: [
      'software-development-thoothukudi',
      'ecommerce-development-thoothukudi',
      'digital-solutions-thoothukudi'
    ]
  },
  {
    slug: 'software-development-thoothukudi',
    path: '/software-development-thoothukudi',
    metaTitle: 'Software Development Company in Thoothukudi | Vision Cloud',
    metaDescription:
      'Custom software development in Thoothukudi, Tamil Nadu. Vision Cloud builds scalable backend systems, business automation tools, booking platforms, and APIs.',
    serviceType: 'Custom Software Development',
    badge: 'SOFTWARE DEVELOPMENT · THOOTHUKUDI',
    h1Prefix: 'Custom Software Development in',
    h1Highlight: 'Thoothukudi',
    h1Suffix: '.',
    intro:
      'When spreadsheets and generic off-the-shelf tools slow down daily operations, custom software brings clarity and control. Vision Cloud engineers reliable backend systems, operational dashboards, and tailored business software for teams in Thoothukudi and across Tamil Nadu.',
    contactServiceParam: 'Custom Software Engineering',
    overviewTitle: 'Software Designed Around How Your Business Actually Works',
    overviewParagraphs: [
      'Every growing business develops its own workflows for customer intake, billing, inventory tracking, dispatch coordination, or reporting. Vision Cloud designs custom software architectures that match those real processes instead of forcing teams to work around rigid software limits.',
      'We focus on maintainable, type-safe engineering practices: clean relational database design, well-structured REST and GraphQL APIs, role-based access control, automated testing, and thorough documentation so your software remains dependable as your operations expand.'
    ],
    offeringsTitle: 'Core Software Engineering Capabilities',
    offerings: [
      {
        title: 'Custom Business & ERP Systems',
        description:
          'Centralized dashboards for managing orders, customer records, inventory, staff workflows, and operational reporting in one cohesive system.'
      },
      {
        title: 'Backend APIs & System Integrations',
        description:
          'Secure RESTful and GraphQL APIs connecting web apps, mobile clients, payment services, messaging tools, and existing databases.'
      },
      {
        title: 'Booking, Dispatch & Tracking Platforms',
        description:
          'Tailored workflow applications for service scheduling, fleet or courier coordination, status updates, and customer notifications.'
      },
      {
        title: 'Legacy Refactoring & Technical Audits',
        description:
          'Codebase reviews, database indexing improvements, and phased migration plans to stabilize aging software systems.'
      }
    ],
    whoItHelpsTitle: 'Ideal Use Cases for Custom Software',
    whoItHelps: [
      'Teams outgrowing manual spreadsheets, paper logs, or disconnected apps',
      'Logistics, courier, and booking operations needing centralized control panels',
      'Companies integrating web portals, mobile apps, and internal databases',
      'Founders building a new SaaS product or proprietary digital platform'
    ],
    technologies: ['TypeScript', 'Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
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
      },
      {
        question: 'Do you support software after initial deployment?',
        answer:
          'Yes. We can arrange ongoing technical support for bug fixes, security updates, dependency maintenance, and incremental feature additions based on agreed scope.'
      }
    ],
    relatedSlugs: [
      'website-development-thoothukudi',
      'app-development-thoothukudi',
      'digital-solutions-thoothukudi'
    ]
  },
  {
    slug: 'app-development-thoothukudi',
    path: '/app-development-thoothukudi',
    metaTitle: 'Mobile App Development in Thoothukudi | Vision Cloud',
    metaDescription:
      'Mobile app development in Thoothukudi, Tamil Nadu. Vision Cloud builds responsive iOS and Android applications using React Native with secure cloud APIs.',
    serviceType: 'Mobile Application Development',
    badge: 'MOBILE APP DEVELOPMENT · THOOTHUKUDI',
    h1Prefix: 'Mobile App Development in',
    h1Highlight: 'Thoothukudi',
    h1Suffix: 'for iOS & Android.',
    intro:
      'Reach customers and empower field teams directly on their smartphones. Vision Cloud engineers cross-platform mobile applications designed for responsive touch interactions, dependable connectivity handling, and seamless synchronization with your web systems.',
    contactServiceParam: 'Mobile Application Development',
    overviewTitle: 'Single-Codebase Efficiency Without Compromising Quality',
    overviewParagraphs: [
      'Maintaining two separate native codebases can double development and update effort for growing businesses. By using cross-platform engineering with React Native and Expo, Vision Cloud delivers applications for both Android and iOS from a unified, type-safe codebase.',
      'Whether you need a customer-facing booking app, a messaging platform, or a staff companion tool for field updates in Thoothukudi and across Tamil Nadu, we focus on clean UI ergonomics, secure authentication, offline resilience, and reliable API communication.'
    ],
    offeringsTitle: 'Mobile Engineering Services',
    offerings: [
      {
        title: 'Cross-Platform Android & iOS Apps',
        description:
          'Modern mobile applications built with React Native and TypeScript, optimized for smooth scrolling, fast startup, and consistent UI across devices.'
      },
      {
        title: 'Customer Booking & Service Apps',
        description:
          'Mobile experiences for scheduling services, placing orders, tracking live status updates, and receiving timely push notifications.'
      },
      {
        title: 'Offline-Capable Field & Staff Apps',
        description:
          'Local data caching and synchronization workflows so teams can capture updates reliably even in low-connectivity conditions.'
      },
      {
        title: 'API Integration & Store Readiness',
        description:
          'Integration with backend servers, payment flows, maps, and notifications, plus build preparation for Google Play and Apple App Store submissions.'
      }
    ],
    whoItHelpsTitle: 'Businesses That Benefit From Mobile Apps',
    whoItHelps: [
      'Delivery, courier, and transport services coordinating drivers and customers',
      'Local retailers and service brands improving repeat customer engagement',
      'Operations teams requiring on-the-go reporting and status updates',
      'Startups validating and launching mobile-first digital products'
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'REST APIs', 'Android', 'iOS'],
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
      },
      {
        question: 'How long does mobile app development typically take?',
        answer:
          'Timelines depend on feature complexity, integrations, and testing scope. Focused apps are scoped into phased milestones, and we provide a clear schedule after discussing your requirements.'
      }
    ],
    relatedSlugs: [
      'software-development-thoothukudi',
      'website-development-thoothukudi',
      'ecommerce-development-thoothukudi'
    ]
  },
  {
    slug: 'ecommerce-development-thoothukudi',
    path: '/ecommerce-development-thoothukudi',
    metaTitle: 'E-commerce Website Development in Thoothukudi | Vision Cloud',
    metaDescription:
      'Custom e-commerce website development in Thoothukudi, Tamil Nadu. Vision Cloud builds fast online stores with product catalogs, checkout flows, and inventory tools.',
    serviceType: 'E-commerce Website Development',
    badge: 'E-COMMERCE DEVELOPMENT · THOOTHUKUDI',
    h1Prefix: 'E-commerce Website Development in',
    h1Highlight: 'Thoothukudi',
    h1Suffix: '.',
    intro:
      'Turn your product catalog into a fast, trustworthy online storefront. Vision Cloud builds responsive e-commerce websites tailored for retail brands, wholesalers, and local businesses in Thoothukudi looking to sell smoothly across Tamil Nadu and India.',
    contactServiceParam: 'E-commerce Development',
    overviewTitle: 'Frictionless Shopping Experiences on Every Screen',
    overviewParagraphs: [
      'Most shoppers browse and purchase directly from their phones. An effective e-commerce website needs clear product photography, intuitive category filtering, fast page loads, and a straightforward checkout experience that builds buyer confidence.',
      'Vision Cloud develops custom online stores and commerce workflows aligned with your catalog size, order fulfillment process, and payment preferences—alongside straightforward admin interfaces for updating prices, stock, and order statuses.'
    ],
    offeringsTitle: 'What We Build for Online Stores',
    offerings: [
      {
        title: 'Custom Online Storefronts',
        description:
          'Mobile-first product catalogs, search and category filters, detailed product pages, and clean shopping cart flows tailored to your brand.'
      },
      {
        title: 'Checkout & Payment Integration',
        description:
          'Structured checkout journeys integrated with your preferred Indian payment gateway options, order confirmation flows, and enquiry-to-order alternatives.'
      },
      {
        title: 'Inventory & Order Management Dashboards',
        description:
          'Admin views to manage products, stock availability, pricing updates, shipping statuses, and customer order histories.'
      },
      {
        title: 'Performance & Product SEO Foundations',
        description:
          'Clean URLs, descriptive image alt text, optimized media loading, and structured page markup to help customers discover your store through search.'
      }
    ],
    whoItHelpsTitle: 'Commerce Businesses We Support',
    whoItHelps: [
      'Retail shops in Thoothukudi expanding into online ordering',
      'Wholesale distributors creating structured B2B product catalogs',
      'Independent product brands selling directly to customers across India',
      'Local food, specialty goods, and supply businesses offering digital ordering'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Cloud CDN'],
    faqs: [
      {
        question: 'Can Vision Cloud build an e-commerce site tailored for mobile shoppers?',
        answer:
          'Yes. We design storefront navigation, product galleries, filters, and checkout screens specifically for fast, comfortable use on smartphones as well as desktops.'
      },
      {
        question: 'Can we manage products and orders ourselves after launch?',
        answer:
          'Yes. We provide a structured admin dashboard or CMS workflow suited to your catalog so your team can update items, stock, and order statuses easily.'
      },
      {
        question: 'Can the store support both online payments and direct WhatsApp orders?',
        answer:
          'Yes. Depending on your sales process, we can integrate payment gateway checkout flows, direct WhatsApp order summaries, or a combination of both.'
      }
    ],
    relatedSlugs: [
      'website-development-thoothukudi',
      'app-development-thoothukudi',
      'digital-solutions-thoothukudi'
    ]
  },
  {
    slug: 'digital-solutions-thoothukudi',
    path: '/digital-solutions-thoothukudi',
    metaTitle: 'Digital Solutions & IT Services in Thoothukudi | Vision Cloud',
    metaDescription:
      'Independent digital solutions and IT engineering services in Thoothukudi, Tamil Nadu: cloud deployment, UI/UX design, AI workflow automation, and technical consulting.',
    serviceType: 'Digital Solutions and IT Services',
    badge: 'DIGITAL SOLUTIONS · THOOTHUKUDI',
    h1Prefix: 'Digital Solutions & IT Services in',
    h1Highlight: 'Thoothukudi',
    h1Suffix: '.',
    intro:
      'Beyond individual websites or apps, Vision Cloud provides cohesive digital engineering: cloud infrastructure, UI/UX design systems, workflow automation, AI integrations, and independent technical consulting for businesses in Thoothukudi and Tamil Nadu.',
    contactServiceParam: 'Technical Consultation',
    overviewTitle: 'Connected Engineering Across Cloud, Design, and Automation',
    overviewParagraphs: [
      'Growing businesses frequently juggle disconnected tools—a slow website on one platform, manual customer tracking on another, and fragile hosting with little visibility when something breaks. Vision Cloud helps connect and modernize these systems with practical architecture.',
      'We operate as an independent digital engineering studio with direct access to senior builders. No unnecessary layers, no inflated claims—just thoughtful technical guidance, dependable implementation, and clear documentation tailored to your stage of growth.'
    ],
    offeringsTitle: 'Integrated Digital Solutions',
    offerings: [
      {
        title: 'Cloud Deployment & Infrastructure',
        description:
          'Containerized hosting, automated CI/CD release pipelines, SSL configuration, domain routing, and CDN edge caching for dependable uptime.'
      },
      {
        title: 'UI/UX & Design System Engineering',
        description:
          'Consistent design tokens, interactive prototypes, and accessible responsive interfaces that reduce user friction across web and mobile.'
      },
      {
        title: 'AI & Practical Workflow Automation',
        description:
          'Focused document parsing, knowledge retrieval, and workflow automation tools designed to reduce repetitive manual effort safely.'
      },
      {
        title: 'Technical Consulting & Architecture Reviews',
        description:
          'Independent evaluations covering technology stack selection, website speed audits, security posture, and long-term scalability planning.'
      }
    ],
    whoItHelpsTitle: 'When to Engage Vision Cloud for Digital Solutions',
    whoItHelps: [
      'Businesses consolidating multiple tools into a single digital workflow',
      'Organizations preparing to move applications onto reliable cloud hosting',
      'Teams needing an independent audit before investing in new software',
      'Leaders exploring practical automation without chasing hype'
    ],
    technologies: ['AWS', 'Cloudflare', 'Docker', 'GitHub Actions', 'Figma', 'Python', 'TypeScript'],
    faqs: [
      {
        question: 'What IT and digital solutions does Vision Cloud offer in Thoothukudi?',
        answer:
          'We offer website development, custom software engineering, mobile app development, e-commerce platforms, cloud deployment, UI/UX design, AI workflow automation, and technical consulting.'
      },
      {
        question: 'Can you help audit or improve an existing website or software system?',
        answer:
          'Yes. We can review your current codebase, hosting setup, Core Web Vitals, SEO fundamentals, and navigation flows, then recommend or implement practical improvements.'
      },
      {
        question: 'Do you work only in Thoothukudi or remotely as well?',
        answer:
          'We prioritize serving businesses in Thoothukudi and Tamil Nadu while operating as a flexible independent engineering studio able to collaborate remotely with clients across India.'
      }
    ],
    relatedSlugs: [
      'website-development-thoothukudi',
      'software-development-thoothukudi',
      'app-development-thoothukudi'
    ]
  }
];

export function getLocalServiceBySlug(slug: string): LocalServicePageData | undefined {
  return localServicesData.find((item) => item.slug === slug);
}
