export const STUDIO_CONTACT = {
  name: 'Fluxurious Tech',
  email: 'fluxurioustech@gmail.com',
  phoneDisplay: '+91 8591903004',
  phoneHref: 'tel:+918591903004',
  location: 'Thane, Mumbai Metro, India',
  timezone: 'IST (UTC+5:30)',
  whatsappHref:
    'https://wa.me/918591903004?text=Hi%20Fluxurious%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20new%20project.',
  availability: 'Accepting New Projects · Rapid 4-Week Sprints',
} as const;

export const AUDIENCES = [
  'Startup Founders',
  'Creative Agencies',
  'App-first Brands',
  'Solo Entrepreneurs',
  'SaaS Builders',
  'MVP-Stage Ventures',
] as const;

export interface StudioStat {
  value: string;
  label: string;
  detail: string;
}

export const STUDIO_STATS: StudioStat[] = [
  {
    value: '150+',
    label: 'Projects Delivered',
    detail: 'Web platforms, mobile apps, dashboards, and backend architectures shipped.',
  },
  {
    value: '50+',
    label: 'Happy Clients',
    detail: 'Founders, agencies, and product teams partnered across builds.',
  },
  {
    value: '7 Days',
    label: 'Average Delivery',
    detail: 'Rapid focused sprints for prototypes, websites, and launch-ready MVPs.',
  },
  {
    value: '24/7',
    label: 'Support Available',
    detail: 'Direct founder and senior engineer communication from kickoff to launch.',
  },
];

export interface CoreOffering {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  aspect: 'landscape' | 'portrait';
}

export const CORE_OFFERINGS: CoreOffering[] = [
  {
    index: '01',
    title: 'Websites',
    summary:
      'High-performance marketing sites, web apps, and e-commerce platforms built with modern frameworks, clean responsive architecture, and SEO readiness.',
    deliverables: ['React / Next.js', 'Design Systems', 'SEO & Performance'],
    image: '/assets/work-dreamstack.jpg',
    imageAlt: 'DreamStack web platform interface built by Fluxurious Tech',
    aspect: 'landscape',
  },
  {
    index: '02',
    title: 'Mobile Apps',
    summary:
      'Sleek cross-platform iOS and Android applications engineered with React Native, Flutter, and Expo — complete with production builds and source handover.',
    deliverables: ['iOS & Android', 'Native APIs', 'APK / IPA Builds'],
    image: '/assets/work-stylish-app.png',
    imageAlt: 'Stylish mobile shopping application designed by Fluxurious Tech',
    aspect: 'portrait',
  },
  {
    index: '03',
    title: 'Backend Systems',
    summary:
      'Robust APIs, database schemas, AI agent pipelines, and cloud deployments built for reliability, scalability, and clean operational handover.',
    deliverables: ['Node.js / Python', 'PostgreSQL & Redis', 'CI/CD & Cloud'],
    image: '/assets/work-student.jpg',
    imageAlt: 'Student Portal analytics dashboard interface',
    aspect: 'landscape',
  },
];

export interface FeaturedProject {
  id: string;
  index: string;
  name: string;
  category: string;
  tags: string[];
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  kind: 'web' | 'mobile';
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'netwealth-india',
    index: '01',
    name: 'NetWealth India',
    category: 'Web Development',
    tags: ['Fintech', 'Investment', 'Web Platform'],
    tagline: 'Premium website for a modern fintech brand',
    description:
      'Financial services platform structured for investment management, insurance, calculators, and wealth planning with clear user conversion paths.',
    image: '/assets/work-netwealth.jpg',
    imageAlt: 'NetWealth India fintech web platform screenshot',
    liveUrl: 'https://netwealth-new.vercel.app/',
    kind: 'web',
  },
  {
    id: 'bayside-sports',
    index: '02',
    name: 'Bayside Sports',
    category: 'Web Development',
    tags: ['Sports', 'Events', 'Web Redesign'],
    tagline: 'Scalable digital experience for sports events',
    description:
      'Modern sports event management platform featuring event customization, package browsing, and streamlined inquiry flows across devices.',
    image: '/assets/work-bayside.jpg',
    imageAlt: 'Bayside Sports event management website screenshot',
    liveUrl: 'https://bayside-seven.vercel.app/',
    kind: 'web',
  },
  {
    id: 'dreamstack',
    index: '03',
    name: 'DreamStack',
    category: 'Backend Systems',
    tags: ['AI Platform', 'Automation', 'Full Stack'],
    tagline: 'AI-powered website builder & workspace',
    description:
      'AI-powered website creation platform supporting bulk client brief imports, project organization, and streamlined deployment workflows.',
    image: '/assets/work-dreamstack.jpg',
    imageAlt: 'DreamStack AI website builder interface screenshot',
    liveUrl: 'https://dreamstack.ai',
    kind: 'web',
  },
  {
    id: 'fitzone',
    index: '04',
    name: 'FitZone Gym',
    category: 'Web Development',
    tags: ['Fitness', 'Membership', 'Booking'],
    tagline: 'Modern, powerful, and built to move',
    description:
      'Comprehensive gym website designed around class schedules, trainer profiles, membership plans, and frictionless trial booking.',
    image: '/assets/work-gym.jpg',
    imageAlt: 'FitZone gym and fitness website screenshot',
    liveUrl: 'https://fit-zone-u3m9.vercel.app/',
    kind: 'web',
  },
  {
    id: 'aarohan',
    index: '05',
    name: 'Aarohan',
    category: 'Web Design',
    tags: ['Education', 'UI/UX Design', 'Accessible Web'],
    tagline: 'Education for every dream',
    description:
      'Accessible educational platform designed to uplift underserved students with welcoming navigation, clear learning goals, and community stories.',
    image: '/assets/work-aarohan.jpg',
    imageAlt: 'Aarohan educational platform design screenshot',
    kind: 'web',
  },
  {
    id: 'student-dashboard',
    index: '06',
    name: 'Student Dashboard',
    category: 'Web Design',
    tags: ['EdTech', 'Dashboard', 'Data Visualization'],
    tagline: 'One hub. Everything students need',
    description:
      'Centralized student portal interface uniting scholarships, courses, schedules, test results, leaderboards, and campus notice boards in one view.',
    image: '/assets/work-student.jpg',
    imageAlt: 'Student Dashboard analytics and portal UI screenshot',
    kind: 'web',
  },
];

export const SHOWCASE_GALLERY = [
  {
    title: 'FitZone Gym',
    discipline: 'Web Platform',
    image: '/assets/work-gym.jpg',
    alt: 'FitZone dark-mode fitness and membership web platform',
    kind: 'web' as const,
  },
  {
    title: 'Stylish App',
    discipline: 'Mobile App',
    image: '/assets/work-stylish-app.png',
    alt: 'Stylish fashion shopping mobile app interface',
    kind: 'mobile' as const,
  },
  {
    title: 'Music App',
    discipline: 'Mobile App',
    image: '/assets/work-music-app.png',
    alt: 'Music streaming mobile app library screen',
    kind: 'mobile' as const,
  },
];

export interface Capability {
  index: string;
  title: string;
  description: string;
  stack: string;
}

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'UI/UX Design',
    description: 'Interfaces and seamless user experiences grounded in clear design systems.',
    stack: 'Figma · Design Tokens · Prototyping',
  },
  {
    index: '02',
    title: 'Frontend',
    description: 'Responsive web apps engineered with modern frameworks and fast rendering.',
    stack: 'React · Next.js · TypeScript · Tailwind',
  },
  {
    index: '03',
    title: 'Backend + Database',
    description: 'Robust server solutions, API contracts, and scalable database architecture.',
    stack: 'Node.js · Python · PostgreSQL · Redis',
  },
  {
    index: '04',
    title: 'Chatbot',
    description: 'Intelligent AI workflows and chatbots for responsive customer engagement.',
    stack: 'OpenAI / Gemini · LangChain · WhatsApp API',
  },
  {
    index: '05',
    title: 'SEO/GEO',
    description: 'Search engine optimization and structured metadata for local and organic discovery.',
    stack: 'Schema.org · Search Console · On-Page SEO',
  },
  {
    index: '06',
    title: 'Full Stack + Deployment',
    description: 'Complete end-to-end development paired with reliable production deployment.',
    stack: 'AWS · Vercel · Docker · CI/CD',
  },
];

export interface SprintStep {
  week: string;
  phase: string;
  title: string;
  description: string;
  outputs: string[];
}

export const FOUR_WEEK_ROADMAP: SprintStep[] = [
  {
    week: 'WEEK 01',
    phase: 'Strategy & Architecture',
    title: 'Discovery, UX Mapping & System Design',
    description:
      'We begin with an in-depth strategy sprint to align on business objectives, architect user journeys, and lock in milestone scopes. Wireframes and system specifications are developed in parallel, establishing a rock-solid technical foundation.',
    outputs: ['Scope lock', 'User flows & wireframes', 'System architecture'],
  },
  {
    week: 'WEEK 02',
    phase: 'UI & Core Engine',
    title: 'High-Fidelity Design & Backend Infrastructure',
    description:
      'Crafting interactive UI layouts with structured design systems while engineers build backend APIs and data models. Every pixel and endpoint is vetted for performance, scalability, and responsiveness.',
    outputs: ['High-fidelity UI kit', 'Database schema', 'Core API endpoints'],
  },
  {
    week: 'WEEK 03',
    phase: 'Full Integration',
    title: 'Feature Assembly, Interactive Flows & APIs',
    description:
      'Transforming high-fidelity mockups into dynamic, fast-loading interfaces connected to live services. Continuous integration cycles with thorough cross-browser and mobile device verification.',
    outputs: ['Live connected views', 'Interactive states', 'Cross-device testing'],
  },
  {
    week: 'WEEK 04',
    phase: 'Polish & Deployment',
    title: 'Testing, Optimization & Production Launch',
    description:
      'End-to-end QA, Lighthouse speed optimization, SEO configuration, and security checks. Zero-downtime deployment to production, client handover, and post-launch performance monitoring.',
    outputs: ['QA & Lighthouse audit', 'Production deploy', '100% IP handover'],
  },
];

export interface StudioStandard {
  index: string;
  title: string;
  summary: string;
}

export const STUDIO_STANDARDS: StudioStandard[] = [
  {
    index: '01',
    title: '100% IP Ownership',
    summary:
      'Full code repository, Figma source files, and deployment credentials handed over directly to your team on completion.',
  },
  {
    index: '02',
    title: 'Direct Senior Access',
    summary:
      'Direct founder and senior engineer access with clear communication — no account-manager layers slowing down decisions.',
  },
  {
    index: '03',
    title: 'Structured Sprint Handover',
    summary:
      'Scoped milestones with deliverables, tech stacks, and timelines defined upfront — no guesswork and no bloated timelines.',
  },
  {
    index: '04',
    title: 'Clean, Scalable Architecture',
    summary:
      'Modular codebases engineered for performance, maintainability, and straightforward future iteration by your internal team.',
  },
];

export interface Testimonial {
  index: string;
  quote: string;
  author: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    index: '01',
    quote:
      "Since integrating this solution into our workflow, we've experienced a significant improvement in efficiency and collaboration.",
    author: 'Ishant Yadav',
    role: 'Founder of TechStartup',
  },
  {
    index: '02',
    quote:
      'The speed and precision with which they executed our project was remarkable. Their innovative approach and technical expertise helped us launch ahead of schedule.',
    author: 'Luziana DMello',
    role: 'CEO of Digital Solutions',
  },
  {
    index: '03',
    quote:
      'From concept to launch, Fluxurious demonstrated exceptional professionalism. Their agile methodology and clear communication made the development process smooth and efficient.',
    author: 'Shardul Bhande',
    role: 'Product Manager at Innovation Co',
  },
];

export type ServiceCategory =
  | 'All'
  | 'Development'
  | 'Design'
  | 'Business'
  | 'AI'
  | 'Marketing';

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  tag: string;
  timeline: string;
  summary: string;
  outcome: string;
  techStack: string[];
  deliverable: string;
  workflow: string[];
  previewImage: string;
  previewAlt: string;
  previewKind?: 'web' | 'mobile';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux-design',
    index: '01',
    name: 'UI/UX Design',
    category: 'Design',
    tag: 'Design First',
    timeline: '3–5 Days',
    summary:
      'Structured user research, wireframes, responsive interface systems, and interactive Figma prototypes ready for smooth engineering handoff.',
    outcome:
      'Eliminate design ambiguity before development starts and align stakeholders on a cohesive, conversion-ready product experience.',
    techStack: ['Figma', 'Protopie', 'Design Tokens', 'Tailwind'],
    deliverable: 'Figma Source Files + Interactive Prototype + Style Guide',
    workflow: [
      'Discovery & Brand Alignment',
      'Wireframing & Information Architecture',
      'Visual Design & Design System',
      'Interactive Prototyping & Usability Review',
      'Full Asset Export & Dev Handoff',
    ],
    previewImage: '/assets/work-fashion.jpg',
    previewAlt: 'Rivo fashion UI/UX design concept',
  },
  {
    id: 'frontend-development',
    index: '02',
    name: 'Frontend Development',
    category: 'Development',
    tag: 'Popular',
    timeline: '5–7 Days',
    summary:
      'High-speed, accessible web interfaces crafted in React, Next.js, and TypeScript with responsive layouts and purposeful motion.',
    outcome:
      'Deliver fast-loading, mobile-first product experiences that maintain visual sharpness and high interactivity across browsers.',
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
    deliverable: 'Clean Modular Source Code + Live Deployment + Docs',
    workflow: [
      'Design Audit & Component Breakdown',
      'Core Setup & Responsive Grid Architecture',
      'Interactive UI & Motion Implementation',
      'Cross-Browser, Mobile & Performance QA',
      'Live Deployment & Code Handover',
    ],
    previewImage: '/assets/work-netwealth.jpg',
    previewAlt: 'NetWealth India responsive frontend platform',
  },
  {
    id: 'backend-database',
    index: '03',
    name: 'Backend & Database Systems',
    category: 'Development',
    tag: 'Core Tech',
    timeline: '5–7 Days',
    summary:
      'Reliable API architectures, relational and cached data modeling, authentication layers, and documented server infrastructure.',
    outcome:
      'Power your product with predictable, well-documented data flows built to scale beyond initial launch.',
    techStack: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
    deliverable: 'Tested Backend API + OpenAPI/Swagger Docs + DB Schema',
    workflow: [
      'Data Modeling & API Contract Definition',
      'Database Schema Setup & Migrations',
      'Core Service Logic & Authentication Build',
      'Endpoint Testing & Security Validation',
      'Swagger Documentation & Container Handover',
    ],
    previewImage: '/assets/work-dreamstack.jpg',
    previewAlt: 'DreamStack backend-powered workspace',
  },
  {
    id: 'mobile-app-development',
    index: '04',
    name: 'Mobile App Development',
    category: 'Development',
    tag: 'High Impact',
    timeline: '7–14 Days',
    summary:
      'Cross-platform iOS and Android apps built with React Native, Flutter, and Expo, integrating native device APIs and real-time backends.',
    outcome:
      'Reach mobile users on both platforms from a unified, maintainable codebase ready for store submission.',
    techStack: ['React Native', 'Flutter', 'Expo', 'Firebase', 'Native APIs'],
    deliverable: 'Production APK/IPA Builds + Source Repository + Setup Guide',
    workflow: [
      'Feature Scoping & Mobile Flow Mapping',
      'Navigation Shell & Shared Component Kit',
      'API Integration & Native Feature Wiring',
      'Device Testing & Performance Tuning',
      'Production Build Packaging & Handover',
    ],
    previewImage: '/assets/work-stylish-app.png',
    previewAlt: 'Stylish mobile shopping application screen',
    previewKind: 'mobile',
  },
  {
    id: 'fullstack-cloud',
    index: '05',
    name: 'Full Stack & Cloud Deployment',
    category: 'Development',
    tag: 'Full Suite',
    timeline: '7–10 Days',
    summary:
      'End-to-end web application delivery uniting frontend, backend, database, CI/CD pipelines, and cloud hosting into one launch-ready build.',
    outcome:
      'Move from concept to a live, owned production product without coordinating separate design, frontend, and DevOps vendors.',
    techStack: ['React/Next.js', 'Node.js', 'PostgreSQL', 'AWS/Vercel', 'CI/CD'],
    deliverable: 'Turnkey Live Application + Full Admin Privileges & Docs',
    workflow: [
      'System Architecture & Milestone Planning',
      'Parallel Frontend & Backend Sprint Execution',
      'Live API Wiring & State Verification',
      'CI/CD Pipeline, Domain & SSL Configuration',
      'Production Launch & Full Admin Handover',
    ],
    previewImage: '/assets/work-gym.jpg',
    previewAlt: 'FitZone full-stack gym website and booking interface',
  },
  {
    id: 'ecommerce-payments',
    index: '06',
    name: 'E-Commerce & Payment Engines',
    category: 'Business',
    tag: 'Revenue Focused',
    timeline: '5–7 Days',
    summary:
      'Custom digital storefronts, product catalogs, checkout flows, and verified payment gateway integrations built for conversion.',
    outcome:
      'Launch a storefront ready to accept orders and payments seamlessly with clean operational training.',
    techStack: ['Stripe', 'Razorpay', 'Next.js', 'Shopify/Custom', 'Tailwind'],
    deliverable: 'Ready-to-Sell Online Store + Gateway Integration + Training',
    workflow: [
      'Catalog Structure & Checkout Flow Mapping',
      'Storefront Design & Responsive Build',
      'Payment Gateway & Webhook Integration',
      'Order Flow & Transaction QA Testing',
      'Store Launch & Admin Walkthrough',
    ],
    previewImage: '/assets/work-bayside.jpg',
    previewAlt: 'Bayside Sports package selection and event platform',
  },
  {
    id: 'ai-agents-chatbots',
    index: '07',
    name: 'AI Agents & Smart Chatbots',
    category: 'AI',
    tag: 'Next-Gen',
    timeline: '3–5 Days',
    summary:
      'Embedded web assistants, WhatsApp bots, and knowledge-grounded AI workflows tailored to support and lead qualification.',
    outcome:
      'Respond instantly to visitor questions and route qualified leads directly to your team around the clock.',
    techStack: ['OpenAI / Gemini', 'LangChain', 'Vector DB', 'WhatsApp API'],
    deliverable: 'Embedded Chatbot / WhatsApp Bot + Admin Control Dashboard',
    workflow: [
      'Use-Case Definition & Knowledge Sourcing',
      'Prompt Architecture & Retrieval Setup',
      'Channel Integration (Web / WhatsApp API)',
      'Response Accuracy & Edge-Case Testing',
      'Dashboard Handover & Monitoring Setup',
    ],
    previewImage: '/assets/work-dreamstack.jpg',
    previewAlt: 'AI-powered DreamStack web builder interface',
  },
  {
    id: 'seo-organic-growth',
    index: '08',
    name: 'SEO & Organic Growth',
    category: 'Marketing',
    tag: 'Growth Engine',
    timeline: '3–5 Days',
    summary:
      'Technical SEO audits, structured Schema.org metadata, Search Console setup, and on-page implementation for stronger search visibility.',
    outcome:
      'Improve crawlability, local discovery, and long-term organic traffic foundations across every key landing page.',
    techStack: ['Schema.org', 'Google Search Console', 'Ahrefs', 'Next SEO'],
    deliverable: 'Audit Report + On-Page Implementation + Actionable Roadmap',
    workflow: [
      'Technical Crawl & Indexability Audit',
      'Keyword Mapping & Metadata Architecture',
      'Schema Markup & On-Page Updates',
      'Search Console Setup & Speed Checks',
      'Growth Roadmap & Reporting Handover',
    ],
    previewImage: '/assets/work-aarohan.jpg',
    previewAlt: 'Aarohan accessible educational web platform',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Development',
  'Design',
  'Business',
  'AI',
  'Marketing',
];

export const SERVICE_PILLARS = [
  { index: '01', title: 'Rapid Delivery', detail: 'Focused sprint turnarounds in 3 to 7 days for core deliverables.' },
  { index: '02', title: 'Clean Architecture', detail: 'Modular, scalable codebases built with modern frameworks.' },
  { index: '03', title: '100% IP Ownership', detail: 'Full code repository, Figma files, and deployment handover.' },
  { index: '04', title: 'Clear Communication', detail: 'Direct access to the founders and engineers building your product.' },
];

export const DELIVERY_METHOD = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description: 'Align on business goals, core features, deliverables, and sprint milestones before a line of code is written.',
  },
  {
    step: '02',
    title: 'Architecture & UI Design',
    description: 'Define user journeys, technical schemas, and responsive visual layouts using structured design systems.',
  },
  {
    step: '03',
    title: 'Agile Development',
    description: 'Build frontend, backend, and integrations in fast, transparent iterations with regular progress demos.',
  },
  {
    step: '04',
    title: 'QA & Optimization',
    description: 'Validate responsiveness across devices, accessibility, performance benchmarks, and end-to-end flows.',
  },
  {
    step: '05',
    title: 'Launch & Handover',
    description: 'Deploy cleanly to production with full documentation, repository ownership, and post-launch readiness.',
  },
];

export type FaqCategory = 'All' | 'Process & Speed' | 'Tech & Ownership' | 'Pricing & Support';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export const SERVICE_FAQS: FaqItem[] = [
  {
    id: 'faq-speed',
    category: 'Process & Speed',
    question: 'How fast can you deliver a website or MVP?',
    answer:
      'Focused single-service sprints such as UI/UX design, AI chatbots, or SEO run 3–5 days. Core web builds take 5–7 days, mobile apps 7–14 days, and complete end-to-end product builds are structured across 4-week delivery sprints.',
  },
  {
    id: 'faq-scope',
    category: 'Process & Speed',
    question: 'How do we kick off a project together?',
    answer:
      'Start by sharing a brief via our project inquiry form or WhatsApp. We review requirements directly with our technical team, lock down scope and deliverables upfront, and move into Discovery & Architecture.',
  },
  {
    id: 'faq-communication',
    category: 'Process & Speed',
    question: 'Who will I communicate with during the build?',
    answer:
      'You get direct founder and senior engineer access throughout the sprint — ensuring fast decisions, clear status updates, and zero translation loss between design and engineering.',
  },
  {
    id: 'faq-ownership',
    category: 'Tech & Ownership',
    question: 'Do we receive full ownership of the code and designs?',
    answer:
      'Yes. Every engagement includes 100% IP ownership — full source repository handover, Figma design source files, database schemas, and admin deployment privileges.',
  },
  {
    id: 'faq-stack',
    category: 'Tech & Ownership',
    question: 'What technology stack do you build with?',
    answer:
      'We primarily build with React, Next.js, TypeScript, Tailwind CSS, and Framer Motion on the frontend; Node.js, Python, PostgreSQL, Redis, and Docker on the backend; React Native, Flutter, and Expo for mobile; and AWS or Vercel for deployment.',
  },
  {
    id: 'faq-pricing',
    category: 'Pricing & Support',
    question: 'How does your pricing work, and are there hidden costs?',
    answer:
      'All deliverables, tech stacks, and timelines are defined upfront with zero hidden fees. Per our published services guidance, Starter Sprints begin at $2,499 for rapid web MVPs and Pro Full-Stack engagements are $4,999; combined multi-service bundles and custom scopes are quoted transparently before kickoff.',
  },
  {
    id: 'faq-postlaunch',
    category: 'Pricing & Support',
    question: 'What happens after launch?',
    answer:
      'We provide clean production deployment, full documentation, training for stores or admin dashboards, and post-launch support availability so your team can operate with confidence.',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Process & Speed',
  'Tech & Ownership',
  'Pricing & Support',
];
