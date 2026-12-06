export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: 'Live' | 'In Development' | 'OPay Hackathon Project' | 'PayPal Hackathon Project';
  statusTone: 'success' | 'development' | 'hackathon';
  launchNote?: string;
  tractionNote?: string;
  role?: string;
  tagline?: string;
  url?: string;
  ctaLabel?: string;
  githubUrl?: string;
  accent: 'blue' | 'violet' | 'cyan';
  summary: string;
  highlights?: string[];
  architectureNote?: string;
  subComponents?: {
    name: string;
    role: string;
    points: string[];
  }[];
  visualType:
    | 'camera-busy'
    | 'workly'
    | 'fiscal-suite'
    | 'wuerld-boost'
    | 'codequest'
    | 'aivora'
    | 'yapo'
    | 'paylens';
  recognitionTag?: string;
}

export const PERSONAL = {
  fullName: 'Akinade Shalom Eniola',
  shortLines: ['AKINADE', 'SHALOM', 'ENIOLA'] as const,
  headline: 'I build things people can actually use.',
  descriptor: 'Full-Stack Developer. Product Builder. Computer Science Student.',
  education: 'Computer Science, Federal University of Lafia (FULAFIA), Nigeria.',
  intro:
    "I'm Akinade Shalom Eniola, a 19-year-old full-stack developer and product builder passionate about technology, software development, and turning ideas into useful digital products. I enjoy exploring emerging technologies, solving practical problems, and building products that create meaningful value.",
  email: 'akinadeshalom2@gmail.com',
  phoneDisplay: '+234 902 484 1176',
  phoneHref: 'tel:+2349024841176',
  githubUrl: 'https://github.com/shalomakinade5-hash',
  linkedinUrl: 'https://www.linkedin.com/in/shalom-akinade-457240321',
};

export const ABOUT_INTERESTS = [
  {
    index: '01',
    title: 'Full-stack development',
    detail: 'Connecting responsive user interfaces with reliable server logic, APIs, and data layers.',
  },
  {
    index: '02',
    title: 'Product development',
    detail: 'Shaping raw ideas into structured, usable software products built for real people.',
  },
  {
    index: '03',
    title: 'Artificial intelligence',
    detail: 'Exploring practical AI workflows that augment everyday planning and productivity.',
  },
  {
    index: '04',
    title: 'Emerging technologies',
    detail: 'Testing modern web tooling and patterns that make software faster and clearer.',
  },
  {
    index: '05',
    title: 'Software engineering',
    detail: 'Writing maintainable TypeScript and component architectures that hold up in production.',
  },
  {
    index: '06',
    title: 'Problem-solving',
    detail: 'Breaking down ambiguous challenges into concrete, shippable technical steps.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'camera-busy',
    number: '01',
    title: 'Camera Busy',
    category: 'Web Application | Webcam Diagnostics | Troubleshooting',
    status: 'In Development',
    statusTone: 'development',
    url: 'https://camera-busy24.vercel.app/',
    ctaLabel: 'View Website',
    githubUrl: 'https://github.com/shalomakinade5-hash/Camera-busy-.git',
    accent: 'blue',
    summary:
      'Camera Busy is a paid, web-based webcam diagnostic and troubleshooting tool that helps users identify and resolve computer camera problems—guiding them through troubleshooting and retesting their webcams.',
    highlights: [
      'Investigates cameras already being used by another application, browser permission restrictions, black camera screens, access problems, Windows privacy settings, and driver conflicts',
      'One-time $5 payment for paid diagnostic functionality via Polar payment integration',
      'Server-side payment verification, webhook integration, signature verification, and secure paid-access entitlement handling',
    ],
    architectureNote:
      'Active development: Polar payment-to-entitlement and webhook verification workflows are implemented for testing and are not yet claimed as end-to-end production-verified.',
    visualType: 'camera-busy',
  },
  {
    id: 'workly',
    number: '02',
    title: 'Workly',
    category: 'Productivity | Web Application',
    status: 'Live',
    statusTone: 'success',
    launchNote: 'Launched First Week of November 2026',
    tractionNote: '30+ Registered Users',
    url: 'https://get-workly.vercel.app/',
    ctaLabel: 'Visit Workly',
    accent: 'violet',
    summary:
      'Workly is a productivity platform designed to help people organise responsibilities, manage tasks and goals, plan their weeks, and maintain daily focus.',
    highlights: [
      'Task management and goal management connected to weekly planning',
      'Daily focus workflows to turn weekly plans into actionable work',
      'AI-assisted productivity features',
      'Launched first week of November 2026 with 30+ registered users',
    ],
    architectureNote:
      'Live launched product built to help users turn weekly plans and goals into structured daily execution.',
    visualType: 'workly',
  },
  {
    id: 'fiscal-pulse-cash-water-flow',
    number: '03',
    title: 'FiscalPulse + Cash Water Flow',
    category: 'Public Finance | Financial Intelligence | Decision Support',
    status: 'Live',
    statusTone: 'success',
    url: 'https://fiscal-pulse-and-cash-flow-em76.vercel.app/',
    ctaLabel: 'Open Live Platform',
    accent: 'cyan',
    recognitionTag: 'Build4MDA — Semi-Finalist',
    summary:
      'FiscalPulse and Cash Water Flow are two interconnected components of one integrated public-fiscal decision-support platform—where FiscalPulse generates Nigerian government revenue projections that Cash Water Flow uses to support expenditure prioritisation.',
    subComponents: [
      {
        name: 'FiscalPulse',
        role: 'Public Revenue Forecasting (Nigeria)',
        points: [
          'Low, Expected, and High revenue scenarios',
          'Deterministic forecasting',
          'Shock simulation',
        ],
      },
      {
        name: 'Cash Water Flow',
        role: 'Expenditure Prioritisation & Allocation',
        points: [
          'Prioritises public expenditure using projected cash',
          'Identifies funded and deferred obligations',
          'Supports three allocation strategies & threshold alerts',
        ],
      },
    ],
    architectureNote:
      'Recognised as Build4MDA — Semi-Finalist as a unified public-finance decision-support platform.',
    visualType: 'fiscal-suite',
  },
  {
    id: 'wuerld-boost',
    number: '04',
    title: 'Wuerld Boost',
    category: 'Social Media Marketing | Digital Platform',
    status: 'Live',
    statusTone: 'success',
    url: 'https://wuerldboost.online/',
    ctaLabel: 'Visit Wuerld Boost',
    accent: 'blue',
    summary:
      'Wuerld Boost is a live Social Media Marketing (SMM) panel providing a digital platform for accessing social media marketing and growth services.',
    highlights: [
      'Dedicated Social Media Marketing (SMM) panel interface',
      'Live digital platform accessible at wuerldboost.online',
    ],
    visualType: 'wuerld-boost',
  },
  {
    id: 'codequest',
    number: '05',
    title: 'CodeQuest',
    category: 'EdTech / Full-Stack Development / Educational Technology',
    status: 'Live',
    statusTone: 'success',
    role: 'Founder & Full-Stack Developer',
    url: 'https://code-quest-eight-gamma.vercel.app/',
    ctaLabel: 'View Live Project',
    accent: 'cyan',
    summary:
      'CodeQuest is a gamified coding education platform that transforms programming education into an interactive learning experience. Featuring structured learning paths, coding challenges, quests, progress tracking and achievements, it helps learners build practical programming skills while staying motivated throughout their journey.',
    subComponents: [
      {
        name: 'Interactive Learning',
        role: 'Structured Paths & Challenges',
        points: [
          'Structured coding lessons & interactive learning experiences',
          'Practical programming challenges & guided learning paths',
        ],
      },
      {
        name: 'Gamification',
        role: 'XP, Quests & Milestones',
        points: [
          'XP and learning progression with quests and challenges',
          'Achievements and milestones that keep practice engaging',
        ],
      },
      {
        name: 'Learner Progress',
        role: 'Tracking & Profiles',
        points: [
          'Learning progress tracking & personalized learning journey',
          'Learner profiles and progress-based achievements',
        ],
      },
      {
        name: 'Community',
        role: 'Peer Collaboration',
        points: [
          'Space for learners to connect, discuss, and share knowledge',
          'Peer learning, collaboration, and sharing project experiences',
        ],
      },
      {
        name: 'Certificates',
        role: 'Verified Credentials',
        points: [
          'Certificates earned through learning paths and assessments',
          'Unique certificate identification & public certificate verification',
        ],
      },
      {
        name: 'Premium Experience',
        role: 'Tiered Access & Payments',
        points: [
          'Payment-enabled access to premium learning features',
          'Differentiated free and premium learner experiences',
        ],
      },
    ],
    highlights: [
      'Addresses beginner intimidation and drop-off by turning static coding lessons into interactive quests and guided paths',
      'Product conception and development, product architecture, and feature development',
      'Full-stack implementation across frontend user experience and backend functionality & integration',
      'Payment and premium-access implementation supporting differentiated free and paid features',
    ],
    architectureNote:
      'Founded and developed end-to-end as a live interactive coding platform where learners build practical programming skills through structured progression.',
    visualType: 'codequest',
  },
  {
    id: 'aivora',
    number: '06',
    title: 'AIVORA',
    category: 'AI | Technology | Product Development',
    status: 'In Development',
    statusTone: 'development',
    accent: 'violet',
    summary:
      'AIVORA is my AI tool, which I am currently developing as an active product build.',
    visualType: 'aivora',
  },
  {
    id: 'yapo',
    number: '07',
    title: 'YAPO',
    category: 'Hackathon Project',
    status: 'OPay Hackathon Project',
    statusTone: 'hackathon',
    accent: 'cyan',
    summary:
      'YAPO is the project we built for the OPay Hackathon—proposing a dollar account within OPay as a hackathon entry.',
    visualType: 'yapo',
  },
  {
    id: 'paylens',
    number: '08',
    title: 'PayLens',
    category: 'Hackathon Project | Fintech | AI',
    status: 'PayPal Hackathon Project',
    statusTone: 'hackathon',
    tagline: 'Recovery starts with clarity.',
    accent: 'blue',
    summary:
      'PayLens is my PayPal Hackathon project, built as a hackathon entry around the tagline "Recovery starts with clarity."',
    visualType: 'paylens',
  },
];

export const RECOGNITION_ITEMS = [
  {
    id: 'build4mda',
    badge: 'Build4MDA — Semi-Finalist',
    heading: 'Public Finance Decision Support',
    context: 'FiscalPulse & Cash Water Flow',
    description:
      'Reached the Build4MDA semi-finals with FiscalPulse and Cash Water Flow—an integrated public-finance solution pairing government revenue forecasting with structured expenditure allocation.',
    link: 'https://fiscal-pulse-and-cash-flow-em76.vercel.app/',
    linkLabel: 'Explore the Live Platform',
  },
  {
    id: 'yapo-opay',
    badge: 'Hackathon & Competition Participation',
    heading: 'YAPO — OPay Competition',
    context: 'Proposed Dollar Account in OPay',
    description:
      'Built YAPO for the OPay competition, proposing a dollar account within OPay and collaborating under competition timelines to shape a practical fintech solution.',
  },
];

export interface SkillGroup {
  group: string;
  summary: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: 'Frontend',
    summary: 'Interfaces, interactive layouts, and component systems',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    summary: 'Server logic, APIs, and webhook workflows',
    items: ['Node.js'],
  },
  {
    group: 'Databases',
    summary: 'Application data, auth, and real-time storage',
    items: ['Firebase', 'Supabase'],
  },
  {
    group: 'Development Tools',
    summary: 'Version control, editing, and cloud deployment',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
];

export const ALL_SKILLS_TICKER = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Firebase',
  'Supabase',
  'Git',
  'GitHub',
  'VS Code',
  'Vercel',
];

export const CAPABILITIES = [
  {
    num: '01',
    title: 'Frontend development',
    detail: 'Responsive, accessible interfaces built with React, Next.js, TypeScript, and Tailwind CSS.',
  },
  {
    num: '02',
    title: 'Full-stack web development',
    detail: 'End-to-end web applications connecting client experiences with Node.js and backend services.',
  },
  {
    num: '03',
    title: 'Building and deploying web applications',
    detail: 'Taking software from local development through GitHub workflows to live deployments on Vercel.',
  },
  {
    num: '04',
    title: 'API integrations',
    detail: 'Connecting third-party services, REST endpoints, and asynchronous webhooks reliably.',
  },
  {
    num: '05',
    title: 'Authentication and database integration',
    detail: 'Setting up user accounts, persisted application state, and structured data access with Firebase and Supabase.',
  },
  {
    num: '06',
    title: 'Payment integrations',
    detail: 'Implementing checkout flows, payment gateways, and webhook verification with accurate sandbox/live discipline.',
  },
  {
    num: '07',
    title: 'Product thinking',
    detail: 'Designing features around real user workflows rather than disconnected technical demos.',
  },
  {
    num: '08',
    title: 'Problem-solving',
    detail: 'Diagnosing edge cases, iterating quickly, and shipping practical fixes when things break.',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Computer Science at FULAFIA',
    subtitle: 'Federal University of Lafia, Nigeria',
    detail:
      'Studying Computer Science while grounding core algorithmic and software engineering concepts in hands-on product building.',
  },
  {
    step: '02',
    title: 'Practical Project Foundations',
    subtitle: 'Learning by Shipping',
    detail:
      'Developing technical skills across HTML, CSS, JavaScript, TypeScript, React, Next.js, and Node.js through real builds.',
  },
  {
    step: '03',
    title: 'Building & Launching Workly',
    subtitle: 'Productivity Platform',
    detail:
      'Created and deployed Workly for task management, goal tracking, and weekly planning—growing to 20+ registered users.',
  },
  {
    step: '04',
    title: 'Working on Camera Busy',
    subtitle: 'Checkout & Webhook Engineering',
    detail:
      'Built Camera Busy around camera workflows, checkout flows, payment integration, and webhook handling.',
  },
  {
    step: '05',
    title: 'FiscalPulse & Cash Water Flow',
    subtitle: 'Public Finance Decision Support',
    detail:
      'Developed FiscalPulse for government revenue forecasting alongside Cash Water Flow for expenditure allocation.',
  },
  {
    step: '06',
    title: 'Developing Wuerld Boost',
    subtitle: 'Live SMM Panel',
    detail:
      'Built and launched Wuerld Boost as a live social media marketing panel for growth and marketing services.',
  },
  {
    step: '07',
    title: 'Build4MDA Semi-Finals',
    subtitle: 'Recognition & Momentum',
    detail:
      'Reached the Build4MDA semi-finals with FiscalPulse and Cash Water Flow, alongside building YAPO (proposing a dollar account) for the OPay competition.',
  },
];

export type SearchTab = 'all' | 'projects' | 'about' | 'skills' | 'experience';

export type FaviconKind =
  | 'shalom'
  | 'codequest'
  | 'workly'
  | 'camera'
  | 'fiscal'
  | 'github'
  | 'linkedin'
  | 'wuerld'
  | 'aivora'
  | 'yapo'
  | 'paylens'
  | 'skills'
  | 'experience'
  | 'contact';

export interface SearchResultEntry {
  id: string;
  rank: number;
  category: 'profile' | 'project' | 'social' | 'skills' | 'experience' | 'contact';
  tabs: SearchTab[];
  siteName: string;
  breadcrumb: string;
  favicon: FaviconKind;
  title: string;
  url?: string;
  githubUrl?: string;
  internalTab?: SearchTab;
  statusText?: string;
  statusTone?: 'live' | 'dev' | 'hackathon';
  metaParts?: string[];
  description: string;
  sitelinks?: {
    title: string;
    subtitle: string;
    targetTab: SearchTab;
  }[];
  subComponents?: {
    name: string;
    role: string;
    points: string[];
  }[];
  highlights?: string[];
  architectureNote?: string;
  keywords: string[];
}

export const SEARCH_RESULTS: SearchResultEntry[] = [
  {
    id: 'profile-main',
    rank: 1,
    category: 'profile',
    tabs: ['all', 'about'],
    siteName: 'Shalom Akinade Eniola',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › profile',
    favicon: 'shalom',
    title: 'Shalom Akinade Eniola — Full-stack Developer',
    internalTab: 'about',
    metaParts: ['AI Engineer', 'Computer Science Student', 'Federal University of Lafia'],
    description:
      "I'm Akinade Shalom Eniola, a 19-year-old full-stack developer, product builder, and Computer Science student at the Federal University of Lafia (FULAFIA), Nigeria—turning ideas into live products across EdTech, productivity, diagnostics, and public finance.",
    sitelinks: [
      {
        title: 'Projects & Shipped Products',
        subtitle: 'CodeQuest, Workly, Camera Busy, FiscalPulse & more',
        targetTab: 'projects',
      },
      {
        title: 'About & Focus Areas',
        subtitle: '19-year-old CS student at FULAFIA building practical software',
        targetTab: 'about',
      },
      {
        title: 'Technical Skills & Stack',
        subtitle: 'React, Next.js, TypeScript, Node.js, Firebase & Supabase',
        targetTab: 'skills',
      },
      {
        title: 'Experience & Recognition',
        subtitle: 'Build4MDA Semi-Finalist, OPay & PayPal hackathons',
        targetTab: 'experience',
      },
    ],
    keywords: [
      'shalom',
      'akinade',
      'eniola',
      'full-stack',
      'fullstack',
      'developer',
      'ai',
      'engineer',
      'about',
      'profile',
      'bio',
      'fulafia',
      'lafia',
      'nigeria',
      'computer science',
      'student',
      '19',
      'product builder',
    ],
  },
  {
    id: 'codequest',
    rank: 2,
    category: 'project',
    tabs: ['all', 'projects'],
    siteName: 'CodeQuest',
    breadcrumb: 'https://code-quest-eight-gamma.vercel.app',
    favicon: 'codequest',
    title: 'CodeQuest — Gamified Coding Education Platform',
    url: 'https://code-quest-eight-gamma.vercel.app/',
    statusText: 'Live',
    statusTone: 'live',
    metaParts: ['Founder & Full-Stack Developer', 'EdTech / Educational Technology'],
    description:
      'CodeQuest is a gamified coding education platform that transforms programming education into an interactive learning experience. Featuring structured learning paths (Python, Web, and Logic), coding challenges, quests, progress tracking, certificates with public verification, and achievements.',
    subComponents: PROJECTS.find((p) => p.id === 'codequest')?.subComponents,
    highlights: PROJECTS.find((p) => p.id === 'codequest')?.highlights,
    architectureNote: PROJECTS.find((p) => p.id === 'codequest')?.architectureNote,
    keywords: [
      'codequest',
      'project',
      'projects',
      'edtech',
      'education',
      'python',
      'javascript',
      'typescript',
      'react',
      'full-stack',
      'backend',
      'gamified',
      'learning',
      'certificates',
      'founder',
      'live',
      'coding',
    ],
  },
  {
    id: 'workly',
    rank: 3,
    category: 'project',
    tabs: ['all', 'projects'],
    siteName: 'Workly',
    breadcrumb: 'https://get-workly.vercel.app',
    favicon: 'workly',
    title: 'Workly — AI-assisted Productivity Platform',
    url: 'https://get-workly.vercel.app/',
    statusText: 'Live',
    statusTone: 'live',
    metaParts: ['Launched Nov 2026', '30+ Registered Users', 'Productivity'],
    description:
      'Workly is a live productivity platform designed to help people organise responsibilities, manage tasks and goals, plan their weeks, and maintain daily focus—powered by AI-assisted productivity workflows.',
    highlights: PROJECTS.find((p) => p.id === 'workly')?.highlights,
    architectureNote: PROJECTS.find((p) => p.id === 'workly')?.architectureNote,
    keywords: [
      'workly',
      'project',
      'projects',
      'productivity',
      'ai',
      'tasks',
      'goals',
      'weekly',
      'focus',
      'react',
      'javascript',
      'typescript',
      'live',
      'users',
    ],
  },
  {
    id: 'camera-busy',
    rank: 4,
    category: 'project',
    tabs: ['all', 'projects'],
    siteName: 'Camera Busy',
    breadcrumb: 'https://camera-busy24.vercel.app',
    favicon: 'camera',
    title: 'Camera Busy — Browser-based Camera Diagnostic Tool',
    url: 'https://camera-busy24.vercel.app/',
    githubUrl: 'https://github.com/shalomakinade5-hash/Camera-busy-.git',
    statusText: 'In Development',
    statusTone: 'dev',
    metaParts: ['Webcam Diagnostics', 'Polar $5 Integration', 'GitHub Repo Available'],
    description:
      'Paid web-based webcam diagnostic and troubleshooting tool helping users investigate busy camera conflicts, browser permissions, black screens, Windows privacy settings, and driver issues—with server-side Polar payment and webhook verification in active development.',
    highlights: PROJECTS.find((p) => p.id === 'camera-busy')?.highlights,
    architectureNote: PROJECTS.find((p) => p.id === 'camera-busy')?.architectureNote,
    keywords: [
      'camera busy',
      'project',
      'projects',
      'webcam',
      'diagnostics',
      'troubleshooting',
      'polar',
      'payment',
      'webhook',
      'backend',
      'server',
      'javascript',
      'react',
      'github',
    ],
  },
  {
    id: 'fiscal-pulse',
    rank: 5,
    category: 'project',
    tabs: ['all', 'projects', 'experience'],
    siteName: 'FiscalPulse + Cash Water Flow',
    breadcrumb: 'https://fiscal-pulse-and-cash-flow-em76.vercel.app',
    favicon: 'fiscal',
    title: 'FiscalPulse — Public Fiscal Intelligence Platform',
    url: 'https://fiscal-pulse-and-cash-flow-em76.vercel.app/',
    statusText: 'Live',
    statusTone: 'live',
    metaParts: ['Build4MDA — Semi-Finalist', 'Paired with Cash Water Flow', 'Public Finance'],
    description:
      'Integrated public-fiscal decision-support platform pairing FiscalPulse (Nigerian government revenue forecasting with Low/Expected/High scenarios, deterministic modeling, and shock simulation) with Cash Water Flow for expenditure prioritisation and allocation strategies.',
    subComponents: PROJECTS.find((p) => p.id === 'fiscal-pulse-cash-water-flow')?.subComponents,
    architectureNote: PROJECTS.find((p) => p.id === 'fiscal-pulse-cash-water-flow')?.architectureNote,
    keywords: [
      'fiscalpulse',
      'fiscal',
      'cash water flow',
      'project',
      'projects',
      'build4mda',
      'semi-finalist',
      'public finance',
      'nigeria',
      'forecasting',
      'react',
      'typescript',
      'javascript',
      'experience',
      'recognition',
    ],
  },
  {
    id: 'github-profile',
    rank: 6,
    category: 'social',
    tabs: ['all', 'about', 'skills'],
    siteName: 'GitHub',
    breadcrumb: 'https://github.com › shalomakinade5-hash',
    favicon: 'github',
    title: "GitHub — Shalom's Developer Profile",
    url: 'https://github.com/shalomakinade5-hash',
    metaParts: ['@shalomakinade5-hash', 'Repositories & Source Code'],
    description:
      'Explore open repositories, TypeScript and JavaScript web applications, React and Next.js frontends, Node.js backends, and active product engineering work by Akinade Shalom Eniola.',
    keywords: [
      'github',
      'code',
      'repositories',
      'repo',
      'open source',
      'javascript',
      'typescript',
      'react',
      'next.js',
      'node.js',
      'backend',
      'skills',
      'developer',
    ],
  },
  {
    id: 'linkedin-profile',
    rank: 7,
    category: 'social',
    tabs: ['all', 'about', 'experience'],
    siteName: 'LinkedIn',
    breadcrumb: 'https://www.linkedin.com › in › shalom-akinade',
    favicon: 'linkedin',
    title: 'LinkedIn — Professional Profile',
    url: 'https://www.linkedin.com/in/shalom-akinade-457240321',
    metaParts: ['Akinade Shalom Eniola', 'Computer Science · FULAFIA'],
    description:
      'Connect with Akinade Shalom Eniola on LinkedIn—Full-Stack Developer, AI Engineer, Product Builder, and 19-year-old Computer Science student at Federal University of Lafia, Nigeria.',
    keywords: [
      'linkedin',
      'profile',
      'experience',
      'work experience',
      'contact',
      'connect',
      'about',
      'professional',
      'fulafia',
      'developer',
    ],
  },
  {
    id: 'wuerld-boost',
    rank: 8,
    category: 'project',
    tabs: ['all', 'projects'],
    siteName: 'Wuerld Boost',
    breadcrumb: 'https://wuerldboost.online',
    favicon: 'wuerld',
    title: 'Wuerld Boost — Social Media Marketing (SMM) Panel',
    url: 'https://wuerldboost.online/',
    statusText: 'Live',
    statusTone: 'live',
    metaParts: ['Social Media Marketing', 'Digital Platform'],
    description:
      'Wuerld Boost is a live Social Media Marketing (SMM) panel providing a digital platform for accessing social media marketing and growth services at wuerldboost.online.',
    highlights: PROJECTS.find((p) => p.id === 'wuerld-boost')?.highlights,
    keywords: [
      'wuerld boost',
      'smm',
      'social media marketing',
      'project',
      'projects',
      'live',
      'digital platform',
      'web application',
    ],
  },
  {
    id: 'aivora',
    rank: 9,
    category: 'project',
    tabs: ['all', 'projects'],
    siteName: 'AIVORA',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › projects › aivora',
    favicon: 'aivora',
    title: 'AIVORA — AI Tool (In Development)',
    internalTab: 'projects',
    statusText: 'In Development',
    statusTone: 'dev',
    metaParts: ['AI', 'Technology', 'Active Product Development'],
    description:
      'AIVORA is an AI tool currently in active development by Akinade Shalom Eniola.',
    keywords: ['aivora', 'ai', 'artificial intelligence', 'project', 'projects', 'in development'],
  },
  {
    id: 'yapo',
    rank: 10,
    category: 'project',
    tabs: ['all', 'projects', 'experience'],
    siteName: 'YAPO · OPay Hackathon',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › hackathons › yapo',
    favicon: 'yapo',
    title: 'YAPO — OPay Hackathon Project (Dollar Account Proposal)',
    internalTab: 'experience',
    statusText: 'OPay Hackathon Project',
    statusTone: 'hackathon',
    metaParts: ['Hackathon Project', 'Fintech'],
    description:
      'YAPO is the project built for the OPay competition—proposing a dollar account within OPay under hackathon timelines.',
    keywords: ['yapo', 'opay', 'hackathon', 'experience', 'work experience', 'project', 'projects', 'fintech'],
  },
  {
    id: 'paylens',
    rank: 11,
    category: 'project',
    tabs: ['all', 'projects', 'experience'],
    siteName: 'PayLens · PayPal Hackathon',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › hackathons › paylens',
    favicon: 'paylens',
    title: 'PayLens — PayPal Hackathon Project',
    internalTab: 'experience',
    statusText: 'PayPal Hackathon Project',
    statusTone: 'hackathon',
    metaParts: ['Fintech | AI', 'Recovery starts with clarity.'],
    description:
      'PayLens is a PayPal Hackathon entry built around fintech and AI with the tagline "Recovery starts with clarity."',
    keywords: ['paylens', 'paypal', 'hackathon', 'ai', 'fintech', 'experience', 'work experience', 'project', 'projects'],
  },
  {
    id: 'skills-overview',
    rank: 12,
    category: 'skills',
    tabs: ['all', 'skills'],
    siteName: 'Skills & Technical Stack',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › skills',
    favicon: 'skills',
    title: 'Technical Skills: React, TypeScript, Node.js, Firebase & Supabase',
    internalTab: 'skills',
    metaParts: ['Frontend', 'Backend', 'Databases', 'Development Tools'],
    description:
      'Core stack spanning HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Firebase, Supabase, Git, GitHub, VS Code, and Vercel—plus guided Python learning paths in CodeQuest and CS coursework.',
    keywords: [
      'skills',
      'stack',
      'technologies',
      'html',
      'css',
      'javascript',
      'typescript',
      'react',
      'next.js',
      'nextjs',
      'tailwind',
      'node',
      'node.js',
      'backend',
      'frontend',
      'firebase',
      'supabase',
      'database',
      'databases',
      'sql',
      'python',
      'git',
      'vercel',
      'api',
    ],
  },
  {
    id: 'experience-overview',
    rank: 13,
    category: 'experience',
    tabs: ['all', 'experience'],
    siteName: 'Experience & Recognition',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › experience',
    favicon: 'experience',
    title: 'Experience, Hackathons & Journey — Build4MDA Semi-Finalist & FULAFIA',
    internalTab: 'experience',
    metaParts: ['Build4MDA Semi-Finalist', 'Founder at CodeQuest', 'FULAFIA CS Student'],
    description:
      'From Computer Science studies at Federal University of Lafia to founding CodeQuest, launching Workly (30+ users), reaching the Build4MDA semi-finals with FiscalPulse + Cash Water Flow, and competing in OPay and PayPal hackathons.',
    keywords: [
      'experience',
      'work experience',
      'journey',
      'recognition',
      'build4mda',
      'semi-finalist',
      'hackathon',
      'opay',
      'paypal',
      'fulafia',
      'founder',
      'career',
      'milestones',
    ],
  },
  {
    id: 'contact-overview',
    rank: 14,
    category: 'contact',
    tabs: ['all', 'about'],
    siteName: 'Contact Shalom',
    breadcrumb: 'akinade-shalom-eniola.vercel.app › contact',
    favicon: 'contact',
    title: 'Contact Akinade Shalom Eniola — Email, Phone & Collaboration',
    url: `mailto:${PERSONAL.email}`,
    internalTab: 'about',
    metaParts: [PERSONAL.email, PERSONAL.phoneDisplay],
    description:
      'Reach Akinade Shalom Eniola directly for full-stack development, AI-assisted web products, technical collaborations, and software engineering opportunities.',
    keywords: [
      'contact',
      'email',
      'phone',
      'hire',
      'collaborate',
      'message',
      'akinadeshalom2@gmail.com',
      'reach',
      'about',
    ],
  },
];

export const AUTOCOMPLETE_SUGGESTIONS: string[] = [
  'Shalom Akinade Eniola',
  'Projects',
  'Python',
  'JavaScript',
  'React',
  'AI',
  'Backend',
  'About',
  'Contact',
  'Skills',
  'Work experience',
  'CodeQuest',
  'Workly',
  'Camera Busy',
  'FiscalPulse',
  'Supabase',
  'Firebase',
  'Wuerld Boost',
];

export const PEOPLE_ALSO_ASK = [
  {
    id: 'paa-who',
    question: 'Who is Shalom Akinade Eniola?',
    answer:
      'Akinade Shalom Eniola is a 19-year-old Full-Stack Developer, AI Engineer, and Computer Science student at the Federal University of Lafia (FULAFIA), Nigeria. He builds practical web applications including CodeQuest, Workly, FiscalPulse + Cash Water Flow, Camera Busy, and Wuerld Boost.',
    targetTab: 'about' as SearchTab,
    linkLabel: 'View About & Profile',
  },
  {
    id: 'paa-stack',
    question: 'What technologies and databases does Shalom work with?',
    answer:
      'His primary stack includes HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Firebase, Supabase, Git, GitHub, VS Code, and Vercel—alongside building Python learning paths in CodeQuest and exploring applied AI integrations.',
    targetTab: 'skills' as SearchTab,
    linkLabel: 'Explore Skills & Stack',
  },
  {
    id: 'paa-experience',
    question: 'What projects and competitions has Shalom built for?',
    answer:
      'He founded and built CodeQuest (live EdTech platform), launched Workly (30+ registered users), reached the Build4MDA semi-finals with FiscalPulse + Cash Water Flow, built Camera Busy and Wuerld Boost, and shipped hackathon projects YAPO (OPay) and PayLens (PayPal).',
    targetTab: 'experience' as SearchTab,
    linkLabel: 'View Experience & Recognition',
  },
  {
    id: 'paa-contact',
    question: 'How can I contact Shalom Akinade Eniola for a project?',
    answer:
      'You can email him directly at akinadeshalom2@gmail.com, call +234 902 484 1176, or connect via GitHub (shalomakinade5-hash) and LinkedIn.',
    targetTab: 'about' as SearchTab,
    linkLabel: 'Open Contact Details',
  },
];

export const RELATED_SEARCHES: string[] = [
  'Projects',
  'React',
  'Python',
  'JavaScript',
  'Backend',
  'AI',
  'Work experience',
  'Contact',
];

