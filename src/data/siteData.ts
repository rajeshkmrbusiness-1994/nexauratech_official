export type ServiceGroup = 'all' | 'testing' | 'development';
export type TemplateCategory = 'all' | 'corporate' | 'ecommerce' | 'healthcare' | 'realestate' | 'mobile';
export type SeasonalTheme = 'default' | 'new-year-2027';

/**
 * Seasonal hero animation toggle.
 * Set back to 'default' after New Year to restore the original
 * 3D particle wave & orbital-ring hero animation verbatim.
 */
export const SEASONAL_THEME: SeasonalTheme = 'new-year-2027';

export interface HeroSlide {
  id: string;
  shortTab: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaTarget: 'contact' | 'templates';
  presetService?: string;
  image: string;
  imageAlt: string;
  statValue: string;
  statLabel: string;
}

export interface ServiceSlideItem {
  id: string;
  title: string;
  group: Exclude<ServiceGroup, 'all'>;
  groupLabel: string;
  shortPitch: string;
  tools: string;
  focusLabel: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
}

export interface BusinessTemplate {
  id: string;
  name: string;
  category: Exclude<TemplateCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  image: string;
  scopeBadge: string;
  pagesIncluded: string;
  previewHeroHeadline: string;
  previewHeroSub: string;
  previewCta: string;
  previewSections: { label: string; detail: string }[];
  accentHex: string;
}

export const COMPANY_INFO = {
  name: 'Nexaura Tech',
  gstin: '33CIQPR2748E1ZZ',
  duns: '310815895',
  primaryEmail: 'nexauratech.team@gmail.com',
  email: 'info@nexauratech.in',
  inquiryEmails: ['nexauratech.team@gmail.com', 'info@nexauratech.in'],
  phoneDisplay: '+91 97892 70232',
  phoneUrl: 'tel:+919789270232',
  instagramUrl:
    'https://www.instagram.com/nexauratech.official?evlk=MXhnMjl6eWJwdzBmdw==',
  instagramHandle: '@nexauratech.official',
  logo: '/assets/aistudio/nexaura_logo_transparent.png',
} as const;

export type SocialPlatform = 'instagram' | 'x' | 'linkedin' | 'facebook';

export interface SocialLinkItem {
  id: SocialPlatform;
  name: string;
  handle: string;
  ariaLabel: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@nexauratech.official',
    ariaLabel: 'Follow Nexaura Tech on Instagram',
    url: 'https://www.instagram.com/nexauratech.official?evlk=MXhnMjl6eWJwdzBmdw==',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '@nexaura_tech',
    ariaLabel: 'Follow Nexaura Tech on X (Twitter)',
    url: 'https://x.com/nexaura_tech',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Nexaura Tech',
    ariaLabel: 'Connect with Nexaura Tech on LinkedIn',
    url: 'https://www.linkedin.com/in/nexaura-tech-61347b458/',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Nexaura Tech',
    ariaLabel: 'Follow Nexaura Tech on Facebook',
    url: 'https://www.facebook.com/share/19VLTdFPYh/',
  },
];

export const ASSETS = {
  // Authentic software testing, web dev, and mobile app engineering visuals
  swManualQa: '/src/assets/images/sw_manual_testing_1797614049944.jpg',
  swAutomation: '/src/assets/images/sw_automation_testing_1797614047993.jpg',
  swApiTesting: '/src/assets/images/sw_api_testing_1797614051012.jpg',
  swLoadTesting: '/src/assets/images/sw_load_testing_1797614051466.jpg',
  swSecurityMobileQa: '/src/assets/images/sw_security_mobile_qa_1797614049877.jpg',
  swWebDev: '/src/assets/images/sw_web_development_1797614175021.jpg',
  swMobileDev: '/src/assets/images/tech3d_mobile_dev_1797612708668.jpg',
  // Brand studio banner, Mission emblem & 3-panel engineering gallery
  expertBanner: '/src/assets/images/nexaura_expert_banner_1797656853152.jpg',
  missionShield: '/src/assets/images/nexaura_mission_shield_1797656852408.jpg',
  galleryCloud: '/src/assets/images/nexaura_cloud_streams_1797656853815.jpg',
  galleryCollab: '/src/assets/images/nexaura_studio_collab_1797656855123.jpg',
  galleryDevices: '/src/assets/images/nexaura_web_mobile_desk_1797656855689.jpg',
  // Business template showcases
  tplCommerce: '/src/assets/images/tpl_commerce_store_1797611333662.jpg',
  tplHealthcare: '/src/assets/images/tpl_healthcare_clinic_1797611333037.jpg',
  tplRealEstate: '/src/assets/images/tpl_real_estate_arch_1797611332453.jpg',
} as const;

export interface StudioGalleryItem {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const STUDIO_GALLERY_ITEMS: StudioGalleryItem[] = [
  {
    id: 'gallery-infra',
    label: 'Performance & APIs',
    title: 'Built for Peak Traffic & Scale',
    caption: 'High-throughput API validation and load profiling so applications stay steady under real demand.',
    image: ASSETS.galleryCloud,
    alt: 'Minimalist glass corridor with glowing cyan and violet optical fiber light streams representing cloud software APIs and scalability',
  },
  {
    id: 'gallery-collab',
    label: 'Engineering & QA Craft',
    title: 'Precision Reviews on Every Release',
    caption: 'Dedicated testers and developers collaborating side-by-side over code, edge cases, and user flows.',
    image: ASSETS.galleryCollab,
    alt: 'Two software engineers collaborating over dual monitors showing dark-mode code editors and modern web interfaces',
  },
  {
    id: 'gallery-devices',
    label: 'Web & Mobile Design',
    title: 'Seamless Across Every Screen',
    caption: 'Responsive business websites and mobile apps crafted for clarity across laptop, tablet, and phone.',
    image: ASSETS.galleryDevices,
    alt: 'Minimalist dark developer desk with laptop, tablet, and smartphone displaying matching modern web and mobile app interfaces',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-testing',
    shortTab: 'Software Testing',
    eyebrow: 'All Types of Software Testing',
    headline: 'Ship bug-free software on every single release.',
    subheadline:
      'Manual, Automation, API, Load, Security, and Real-Device QA engineered by dedicated testers so your product launches with confidence.',
    ctaLabel: 'Book Free QA Audit',
    ctaTarget: 'contact',
    presetService: 'Automation Testing',
    image: ASSETS.swAutomation,
    imageAlt: 'Laptop displaying automated test runner pass checklists and multi-browser Chrome, Firefox, and Safari test windows',
    statValue: 'Full QA Stack',
    statLabel: 'Manual, Automation, API, Load & Security coverage',
  },
  {
    id: 'slide-api-load',
    shortTab: 'API & Load QA',
    eyebrow: 'API, Load & Performance Testing',
    headline: 'Built to handle peak traffic and complex integrations.',
    subheadline:
      'Validate REST & GraphQL APIs and stress-test your servers under heavy user concurrency before going live.',
    ctaLabel: 'Request Load & API QA',
    ctaTarget: 'contact',
    presetService: 'Load & Performance Testing',
    image: ASSETS.swLoadTesting,
    imageAlt: 'Curved studio monitor displaying a 10,000 concurrent user load test dashboard with response time and throughput charts',
    statValue: 'Stress Verified',
    statLabel: 'High-concurrency load & API contract validation',
  },
  {
    id: 'slide-web-dev',
    shortTab: 'Website Development',
    eyebrow: 'Business Websites & Web Applications',
    headline: 'High-converting websites designed and QA-tested for growth.',
    subheadline:
      'Custom corporate websites, e-commerce stores, and readymade industry templates engineered for speed, SEO, and conversions.',
    ctaLabel: 'Explore Business Templates',
    ctaTarget: 'templates',
    presetService: 'Website Development',
    image: ASSETS.swWebDev,
    imageAlt: 'Curved display showing a responsive business website alongside a floating React TypeScript code editor and tablet mockup',
    statValue: 'Custom + Ready',
    statLabel: 'Bespoke sites & readymade business templates',
  },
  {
    id: 'slide-mobile-dev',
    shortTab: 'Mobile App Dev',
    eyebrow: 'iOS & Android Mobile App Development',
    headline: 'Modern mobile apps engineered for smooth everyday use.',
    subheadline:
      'Native and cross-platform iOS & Android apps for retail, bookings, and services—verified across physical devices before release.',
    ctaLabel: 'Start Your Mobile App',
    ctaTarget: 'contact',
    presetService: 'Mobile App Development',
    image: ASSETS.swMobileDev,
    imageAlt: 'Floating flagship smartphones surrounded by frosted glass mobile app interface widgets',
    statValue: 'iOS & Android',
    statLabel: 'Store-ready mobile builds verified on real devices',
  },
];

export const SERVICE_ITEMS: ServiceSlideItem[] = [
  {
    id: 'manual-testing',
    title: 'Manual Testing',
    group: 'testing',
    groupLabel: 'QA Testing',
    shortPitch:
      'Hands-on functional, exploratory, usability, and regression testing that uncovers real user-flow defects before customers encounter them.',
    tools: 'Test Matrices · Exploratory · Real Devices',
    focusLabel: 'End-to-End QA',
    image: ASSETS.swManualQa,
    imageAlt: 'Laptop and mobile app screens surrounded by floating QA test pass checkmarks and bug inspection cards',
    deliverables: [
      'Structured test cases & regression checklists',
      'Reproducible bug reports with steps & screenshots',
      'Cross-browser, usability & edge-case walkthroughs',
      'Pre-release sign-off verification summary',
    ],
  },
  {
    id: 'automation-testing',
    title: 'Automation Testing',
    group: 'testing',
    groupLabel: 'QA Testing',
    shortPitch:
      'Reliable end-to-end UI and regression automation wired into your CI/CD pipeline so every deployment is verified automatically.',
    tools: 'Playwright · Cypress · Selenium · Appium',
    focusLabel: 'CI/CD Ready',
    image: ASSETS.swAutomation,
    imageAlt: 'Automated test runner interface showing passing login, database, API, and checkout checks across Chrome, Firefox, and Safari',
    deliverables: [
      'Reusable Page Object automation architecture',
      'Critical user-journey UI & regression test suites',
      'CI/CD pipeline integration with HTML test reports',
      'Flaky-test stabilization & team handover docs',
    ],
  },
  {
    id: 'api-testing',
    title: 'API Testing',
    group: 'testing',
    groupLabel: 'QA Testing',
    shortPitch:
      'Contract, schema, authentication, and negative payload validation across REST and GraphQL APIs to prevent backend breakages.',
    tools: 'Postman · Newman · REST Assured',
    focusLabel: 'Contract & Auth',
    image: ASSETS.swApiTesting,
    imageAlt: 'REST API client sending JSON request and receiving 200 OK payload connected to web browser and mobile app screens',
    deliverables: [
      'Automated Postman / REST Assured collections',
      'JSON schema, status code & boundary validations',
      'Auth token, role permission & negative-case tests',
      'CI-ready Newman reports for every build',
    ],
  },
  {
    id: 'load-testing',
    title: 'Load & Performance Testing',
    group: 'testing',
    groupLabel: 'QA Testing',
    shortPitch:
      'Concurrency, spike, and soak testing that exposes slow queries, memory leaks, and server limits before high-traffic campaigns.',
    tools: 'k6 · Apache JMeter · Grafana',
    focusLabel: 'High Concurrency',
    image: ASSETS.swLoadTesting,
    imageAlt: 'Performance stress testing dashboard displaying 10,000 concurrent users, latency graphs, and peak requests per second',
    deliverables: [
      'Load, spike, stress & endurance test scripts',
      'P95 / P99 latency, error-rate & throughput analysis',
      'Bottleneck summary across APIs & database calls',
      'Actionable capacity recommendations before launch',
    ],
  },
  {
    id: 'security-mobile-qa',
    title: 'Security & Mobile Device QA',
    group: 'testing',
    groupLabel: 'QA Testing',
    shortPitch:
      'OWASP Top 10 vulnerability testing paired with physical iOS and Android device lab verification for payments and offline flows.',
    tools: 'OWASP ZAP · Burp Suite · Physical Device Lab',
    focusLabel: 'Audit Certified',
    image: ASSETS.swSecurityMobileQa,
    imageAlt: 'iPhone, Android smartphone, and tablet beside a verified software security audit checklist glass panel',
    deliverables: [
      'OWASP Top 10 security check & header audit',
      'Physical iOS & Android screen, gesture & network QA',
      'Payment, OTP & permission flow verification',
      'Prioritized risk report with remediation guidance',
    ],
  },
  {
    id: 'website-development',
    title: 'Website Development',
    group: 'development',
    groupLabel: 'Development',
    shortPitch:
      'Modern business websites, company portals, and e-commerce stores engineered for clean design, SEO, and lead conversion.',
    tools: 'React · Next.js · Tailwind · SEO',
    focusLabel: 'Responsive & SEO',
    image: ASSETS.swWebDev,
    imageAlt: 'Curved desktop monitor showcasing responsive website layout paired with React code window and tablet preview',
    deliverables: [
      'Custom responsive UI for desktop, tablet & mobile',
      'SEO-friendly structure, meta tags & clean forms',
      'Custom builds or tailored readymade templates',
      'Cross-browser & functional QA verification',
    ],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    group: 'development',
    groupLabel: 'Development',
    shortPitch:
      'Custom iOS and Android apps built with Flutter and React Native—complete with backend APIs, admin panels, and store-ready QA.',
    tools: 'Flutter · React Native · iOS & Android',
    focusLabel: 'iOS & Android',
    image: ASSETS.swMobileDev,
    imageAlt: 'Floating smartphones surrounded by dark frosted glass mobile application UI cards',
    deliverables: [
      'Unified iOS & Android app architecture & UI',
      'Backend API integration, auth & push notifications',
      'Admin panel setup for managing orders & users',
      'Device lab QA & app-store readiness checks',
    ],
  },
];

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'healthcare', label: 'Clinic' },
  { id: 'realestate', label: 'Real Estate' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'mobile', label: 'Mobile App' },
];

export const BUSINESS_TEMPLATES: BusinessTemplate[] = [
  {
    id: 'nexa-commerce',
    name: 'Aurelia Retail Store',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce',
    tagline: 'Online store with product filters, cart & UPI/card checkout.',
    image: ASSETS.tplCommerce,
    scopeBadge: 'QA Verified Build',
    pagesIncluded: '8 Pages',
    previewHeroHeadline: 'Curated architectural goods crafted for everyday living.',
    previewHeroSub: 'Clean storefront with collection filtering, stock alerts, and smooth one-page checkout.',
    previewCta: 'Shop Collection',
    previewSections: [
      { label: 'Product Catalog', detail: 'Category filters, size variants & crisp galleries' },
      { label: 'Express Checkout', detail: 'UPI, card & COD with automated order alerts' },
      { label: 'Order Admin', detail: 'Update products, pricing & promos anytime' },
    ],
    accentHex: '#B45309',
  },
  {
    id: 'nexa-clinic',
    name: 'Veritas Clinic & Dental',
    category: 'healthcare',
    categoryLabel: 'Clinic & Healthcare',
    tagline: 'Doctor directory, treatment list & online appointment booking.',
    image: ASSETS.tplHealthcare,
    scopeBadge: 'Mobile Responsive',
    pagesIncluded: '6 Pages',
    previewHeroHeadline: 'Modern clinic care built around patient trust and calm.',
    previewHeroSub: 'Book specialist slots online, view transparent treatments, and connect easily.',
    previewCta: 'Book Appointment',
    previewSections: [
      { label: 'Doctors & Specialties', detail: 'Credentials, hours & patient trust profiles' },
      { label: 'Slot Booking', detail: 'Simple 2-step online appointment confirmation' },
      { label: 'Clinic Location', detail: 'Directions, contact desk & WhatsApp inquiry' },
    ],
    accentHex: '#0F766E',
  },
  {
    id: 'nexa-estates',
    name: 'Monolith Real Estate',
    category: 'realestate',
    categoryLabel: 'Real Estate',
    tagline: 'Property listings, floor plans & site-visit lead capture.',
    image: ASSETS.tplRealEstate,
    scopeBadge: 'SEO Structured',
    pagesIncluded: '7 Pages',
    previewHeroHeadline: 'Contemporary villas & apartments built for lasting value.',
    previewHeroSub: 'Browse verified developments, view floor plans, and schedule private site visits.',
    previewCta: 'Schedule Site Visit',
    previewSections: [
      { label: 'Project Listings', detail: 'Filter by location, sq.ft. & budget range' },
      { label: 'Floor Plans', detail: 'Clean layouts & brochure downloads' },
      { label: 'Buyer Inquiries', detail: 'Direct lead capture straight to your sales team' },
    ],
    accentHex: '#1D4ED8',
  },
  {
    id: 'nexa-corporate',
    name: 'Stratos Corporate Agency',
    category: 'corporate',
    categoryLabel: 'Business & Corporate',
    tagline: 'High-trust company site for services, IT & consulting firms.',
    image: ASSETS.swWebDev,
    scopeBadge: 'Brand Customizable',
    pagesIncluded: '6 Pages',
    previewHeroHeadline: 'Precision consulting & services built for growing companies.',
    previewHeroSub: 'Present your core offerings, client results, and direct quote form clearly.',
    previewCta: 'Request Quote',
    previewSections: [
      { label: 'Core Services', detail: 'Scannable offerings with clear deliverables' },
      { label: 'Client Results', detail: 'Project proof & attributable testimonials' },
      { label: 'Lead Desk', detail: 'Validated contact form + direct email routing' },
    ],
    accentHex: '#2563EB',
  },
  {
    id: 'nexa-mobile-app',
    name: 'Pulse Business Mobile App',
    category: 'mobile',
    categoryLabel: 'Mobile App UI',
    tagline: 'iOS & Android app foundation for bookings, orders & payments.',
    image: ASSETS.swMobileDev,
    scopeBadge: 'iOS & Android',
    pagesIncluded: '18 Screens',
    previewHeroHeadline: 'Smooth iOS & Android customer experience in one build.',
    previewHeroSub: 'Pre-tested mobile architecture covering OTP login, live tracking, and payments.',
    previewCta: 'Build This App',
    previewSections: [
      { label: 'Smooth Onboarding', detail: 'OTP sign-in, Google/Apple login & biometrics' },
      { label: 'Live Tracking', detail: 'Real-time bookings, order status & push alerts' },
      { label: 'Store Ready', detail: 'Play Store & App Store QA readiness support' },
    ],
    accentHex: '#7C3AED',
  },
  {
    id: 'nexa-saas-launch',
    name: 'Vanguard Tech Showcase',
    category: 'corporate',
    categoryLabel: 'SaaS & Tech',
    tagline: 'Dark-mode product launch showcase with interactive demos.',
    image: ASSETS.swLoadTesting,
    scopeBadge: 'Full QA Included',
    pagesIncluded: '6 Pages',
    previewHeroHeadline: 'Launch your digital product with instant clarity.',
    previewHeroSub: 'Highlight product workflows, transparent tiers, and demo sign-ups.',
    previewCta: 'Book Demo',
    previewSections: [
      { label: 'Product Walkthrough', detail: 'Interactive screens & benefit highlights' },
      { label: 'Clear Plans', detail: 'Simple comparison layout for conversions' },
      { label: 'QA Tested Code', detail: 'Cross-browser & mobile verified before handoff' },
    ],
    accentHex: '#3B82F6',
  },
];

export const QUICK_TRUST_STRIP = [
  { value: 'All QA Types', label: 'Manual · Automation · API · Load · Security' },
  { value: 'Web & Mobile', label: 'Business Websites & iOS / Android Apps' },
  { value: 'Custom & Ready', label: 'Tailored Builds & Readymade Templates' },
  { value: 'GST Registered', label: 'Official GSTIN · 33CIQPR2748E1ZZ' },
];
