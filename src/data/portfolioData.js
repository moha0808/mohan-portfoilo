/**
 * Single configuration layer for Mohanasundar S's 3D Interactive Portfolio.
 * Uses stable semantic asset IDs: keyboard-hero, tech-icon-[name],
 * experience-[index], project-[slug], and contact-mark.
 */

export const assetSlots = {
  heroKeyboard: 'keyboard-hero',
  contactMark: 'contact-mark',
};

export const personalInfo = {
  brandShort: 'Mohanasundar S.',
  brandName: 'MOHANASUNDAR®',
  fullName: 'Mohanasundar S',
  greeting: 'Hi, I am',
  heroLine1: 'Mohanasundar',
  heroLine2: 'S.',
  role: 'UI/UX Designer · Data Analytics · Technical Trainer',
  tagline: 'Designing Meaningful Experiences. Turning Data Into Insights.',
  aboutSummary:
    'Based in Chennai, India — bridging human-centered UI/UX craft, analytical decision-making with Power BI & Python, and mentoring 1,000+ students across Tamil Nadu, Pondicherry, and Andhra Pradesh.',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 63836 34491',
  phoneHref: 'tel:+916383634491',
  email: 'mohanasundars909@gmail.com',
  emailHref: 'mailto:mohanasundars909@gmail.com',
  availability: 'Available for Opportunities',
  resumeUrl: null, // Set PDF URL (e.g. '/Mohanasundar_S_Resume.pdf') when ready
};

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'tech-stack', label: 'Tech Stack', href: '#tech-stack' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const socialLinks = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    short: 'in',
    url: 'https://www.linkedin.com/in/mohanasundar-s-81b960220/',
  },
  {
    id: 'github',
    name: 'GitHub',
    short: 'GH',
    url: 'https://github.com/moha0808',
  },
  {
    id: 'behance',
    name: 'Behance',
    short: 'Bē',
    url: 'https://www.behance.net/20ad033mohansu',
  },
];

/**
 * 20 colorful rounded 3D keycaps arranged as 5 columns x 4 rows on the floating keyboard.
 * Ordered row-by-row from top-left to bottom-right.
 */
export const keyboardKeys = [
  // Row 1
  {
    assetId: 'tech-icon-figma',
    name: 'Figma',
    mark: 'Fg',
    color: '#A855F7',
    textColor: '#FFFFFF',
    category: 'UI/UX Design',
    detail: 'Interface design, auto-layout systems & interactive prototypes',
  },
  {
    assetId: 'tech-icon-xd',
    name: 'Adobe XD',
    mark: 'Xd',
    color: '#7C2D12',
    textColor: '#FDBA74',
    category: 'UI/UX Design',
    detail: 'High-fidelity wireframes & interactive advertising screens',
  },
  {
    assetId: 'tech-icon-python',
    name: 'Python',
    mark: 'Py',
    color: '#2563EB',
    textColor: '#FACC15',
    category: 'Data Analytics',
    detail: 'Data cleaning, EDA & predictive analytics pipelines',
  },
  {
    assetId: 'tech-icon-powerbi',
    name: 'Power BI',
    mark: 'BI',
    color: '#EAB308',
    textColor: '#171717',
    category: 'Data Analytics',
    detail: 'Interactive KPI dashboards & executive reporting',
  },
  {
    assetId: 'tech-icon-flutter',
    name: 'Flutter',
    mark: 'Fl',
    color: '#0EA5E9',
    textColor: '#FFFFFF',
    category: 'Mobile & Tools',
    detail: 'Cross-platform mobile apps with Provider & BLoC',
  },

  // Row 2
  {
    assetId: 'tech-icon-html',
    name: 'HTML5',
    mark: 'H5',
    color: '#EA580C',
    textColor: '#FFFFFF',
    category: 'UI/UX Design',
    detail: 'Semantic accessible web markup & responsive structures',
  },
  {
    assetId: 'tech-icon-css',
    name: 'CSS3',
    mark: 'C3',
    color: '#0284C7',
    textColor: '#FFFFFF',
    category: 'UI/UX Design',
    detail: 'Modern layouts, visual systems & motion styling',
  },
  {
    assetId: 'tech-icon-pandas',
    name: 'Pandas',
    mark: 'Pd',
    color: '#1E293B',
    textColor: '#38BDF8',
    category: 'Data Analytics',
    detail: 'Dataframe manipulation & tabular loan risk modeling',
  },
  {
    assetId: 'tech-icon-sql',
    name: 'SQL',
    mark: 'SQL',
    color: '#059669',
    textColor: '#FFFFFF',
    category: 'Data Analytics',
    detail: 'Relational querying, aggregations & metric extraction',
  },
  {
    assetId: 'tech-icon-firebase',
    name: 'Firebase',
    mark: 'Fb',
    color: '#F59E0B',
    textColor: '#171717',
    category: 'Mobile & Tools',
    detail: 'Firestore real-time sync & backend app integration',
  },

  // Row 3
  {
    assetId: 'tech-icon-js',
    name: 'JavaScript',
    mark: 'JS',
    color: '#F97316',
    textColor: '#FFFFFF',
    category: 'UI/UX Design',
    detail: 'Interactive web behaviors & modern front-end flows',
  },
  {
    assetId: 'tech-icon-react',
    name: 'React',
    mark: 'Re',
    color: '#38BDF8',
    textColor: '#0F172A',
    category: 'Mobile & Tools',
    detail: 'Component-driven responsive web applications',
  },
  {
    assetId: 'tech-icon-excel',
    name: 'Excel',
    mark: 'XL',
    color: '#16A34A',
    textColor: '#FFFFFF',
    category: 'Data Analytics',
    detail: 'PivotTables, XLOOKUP, VLOOKUP & executive dashboards',
  },
  {
    assetId: 'tech-icon-tableau',
    name: 'Tableau',
    mark: 'Tb',
    color: '#1D4ED8',
    textColor: '#FFFFFF',
    category: 'Data Analytics',
    detail: 'Visual analytics storytelling & multi-dimensional charts',
  },
  {
    assetId: 'tech-icon-miro',
    name: 'Miro',
    mark: 'Mi',
    color: '#FACC15',
    textColor: '#171717',
    category: 'UX Research',
    detail: 'User flows, journey mapping & collaborative workshops',
  },

  // Row 4
  {
    assetId: 'tech-icon-ux',
    name: 'UX Research',
    mark: 'UX',
    color: '#EC4899',
    textColor: '#FFFFFF',
    category: 'UX Research',
    detail: 'User interviews, personas, heuristics & usability testing',
  },
  {
    assetId: 'tech-icon-git',
    name: 'GitHub',
    mark: 'Git',
    color: '#18181B',
    textColor: '#FFFFFF',
    category: 'Mobile & Tools',
    detail: 'Version control, open-source analytics & collaboration',
  },
  {
    assetId: 'tech-icon-jupyter',
    name: 'Jupyter',
    mark: 'Jp',
    color: '#E11D48',
    textColor: '#FFFFFF',
    category: 'Data Analytics',
    detail: 'Reproducible EDA notebooks with Matplotlib & Seaborn',
  },
  {
    assetId: 'tech-icon-canva',
    name: 'Canva',
    mark: 'Cv',
    color: '#06B6D4',
    textColor: '#FFFFFF',
    category: 'Mobile & Tools',
    detail: 'Visual decks, marketing creatives & workshop materials',
  },
  {
    assetId: 'tech-icon-jira',
    name: 'Jira',
    mark: 'Jr',
    color: '#15803D',
    textColor: '#FFFFFF',
    category: 'Mobile & Tools',
    detail: 'Agile sprint planning & cross-functional handoff',
  },
];

export const techStackSection = {
  heading: 'Tech Stack',
  hint: '( hint: hover or press a key )',
  categories: [
    {
      title: 'UI/UX Design',
      items: ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'Design Systems', 'User Flows'],
    },
    {
      title: 'UX Research',
      items: ['User Research', 'Personas', 'Journey Mapping', 'Usability Testing', 'Accessibility'],
    },
    {
      title: 'Data Analytics',
      items: ['Python', 'Power BI', 'SQL', 'Microsoft Excel', 'Pandas', 'NumPy', 'Tableau', 'EDA'],
    },
    {
      title: 'Mobile & Tools',
      items: ['Flutter', 'Provider & BLoC', 'Firebase Firestore', 'REST APIs', 'Jira', 'Miro', 'Jupyter'],
    },
  ],
};

export const experienceSection = {
  heading: 'Experience',
  subtitle: '1+ years professional journey · 1,000+ students trained across TN, PY & AP.',
  items: [
    {
      assetId: 'experience-0',
      position: 'UI/UX Designer & Technical Trainer',
      company: 'VEI Technologies · Chennai',
      duration: 'Jan 2025 – Present',
      isCurrent: true,
      bullets: [
        'Designed intuitive web and mobile interfaces using Figma while maintaining consistent design systems.',
        'Conducted UX research, user interviews, and usability testing to apply data-informed design decisions.',
        'Delivered hands-on UI/UX Design & Data Analytics workshops and trained 1,000+ students across Tamil Nadu, Pondicherry, and Andhra Pradesh.',
        'Analyzed datasets and developed interactive Power BI dashboards.',
      ],
      tags: ['Figma', 'Design Systems', 'UX Research', 'Power BI', 'Training'],
    },
    {
      assetId: 'experience-1',
      position: 'Design Intern',
      company: 'Airtory Interactive · Bangalore',
      duration: 'Sep 2024 – Dec 2024',
      isCurrent: false,
      bullets: [
        'Created 20+ high-fidelity wireframes and interactive prototypes using Figma and Adobe XD.',
        'Streamlined design-to-development handoff time by 25% across an 8-member cross-functional team.',
        'Delivered 15+ production-ready advertising interfaces, affiliate creatives, carousel posts, and collections.',
      ],
      tags: ['Figma', 'Adobe XD', 'Prototyping', 'Ad Creatives'],
    },
    {
      assetId: 'experience-2',
      position: 'Flutter Developer',
      company: 'Teckzy Research · Contract | Remote',
      duration: 'Apr 2024 – Jun 2024',
      isCurrent: false,
      bullets: [
        'Built cross-platform mobile applications using Flutter and Firebase.',
        'Implemented scalable state management with Provider and BLoC.',
        'Integrated REST APIs and optimized mobile app performance.',
      ],
      tags: ['Flutter', 'Firebase', 'Provider', 'BLoC', 'REST APIs'],
    },
    {
      assetId: 'experience-3',
      position: 'UI/UX Design Intern',
      company: 'Redmind Technologies · Namakkal',
      duration: 'Dec 2023 – Apr 2024',
      isCurrent: false,
      bullets: [
        'Completed a four-month UI/UX Design internship focused on interface design and interactive prototyping.',
        'Built practical user-centered design workflows and digital product screens.',
      ],
      tags: ['UI/UX Design', 'Wireframing', 'Prototyping'],
    },
  ],
  education: {
    assetId: 'experience-education',
    degree: 'B.Tech – Artificial Intelligence & Data Science',
    institution: 'Muthayammal Engineering College, Namakkal',
    duration: '2020 – 2024',
    cgpa: 'CGPA: 8.9 / 10',
  },
};

export const projectsSection = {
  heading: 'Projects',
  subtitle: 'Selected work across UI/UX, SaaS Web, Mobile Apps & Data Analytics.',
  items: [
    {
      assetId: 'project-loan-analysis',
      number: '01',
      title: 'Loan Analysis',
      tagline: 'Borrower Demographics, Credit Risk & Power BI Analytics',
      category: 'Data Analytics',
      description:
        'A comprehensive loan analytics project focused on borrower demographics, loan characteristics, credit risk, and default patterns using Python, Excel, and Power BI.',
      tools: ['Python', 'Pandas', 'Power BI', 'Excel', 'Seaborn'],
      floatingMarks: ['Py', 'BI', 'XL'],
      highlights: [
        'Borrower demographic, income & employment analysis',
        'Debt-to-income ratio, interest rate & charge-off risk modeling',
        'Interactive Power BI dashboard & Excel PivotTable reporting',
        'VLOOKUP & XLOOKUP multi-source data matching',
      ],
      link: 'https://github.com/moha0808/Loan-analysis',
      buttonLabel: 'View GitHub Project',
      gradient: 'from-[#1D4ED8] via-[#4F46E5] to-[#0F172A]',
      accent: '#38BDF8',
      mockupType: 'analytics',
    },
    {
      assetId: 'project-newagenxt',
      number: '02',
      title: 'NEWAGENXT Agency Platform',
      tagline: 'Next-Gen Digital Agency & SaaS Product Web UI',
      category: 'UI/UX · SaaS Web',
      description:
        'Next-generation digital agency platform and SaaS product website design with modern layout hierarchy and dynamic aesthetics.',
      tools: ['Figma', 'Design Systems', 'SaaS Web UI', 'Responsive Design'],
      floatingMarks: ['Fg', 'UI', 'SaaS'],
      highlights: [
        'Modern agency layout hierarchy & visual storytelling',
        'SaaS product showcase architecture',
        'Dynamic editorial aesthetics & conversion modules',
        'Reusable Figma component library',
      ],
      link: 'https://www.figma.com/design/J1xzLxpQj3rxf69M2UlBEt/NEWAGENXT?m=auto&t=FXYE2eevppR7hkIU-1',
      buttonLabel: 'View Figma Design',
      gradient: 'from-[#C2410C] via-[#EA580C] to-[#7C2D12]',
      accent: '#FDBA74',
      mockupType: 'newagenxt',
    },
    {
      assetId: 'project-carewise',
      number: '03',
      title: 'CareWise Healthcare',
      tagline: 'Patient-First Doctor Discovery & Telehealth App',
      category: 'UI/UX Design',
      description:
        'A patient-first healthcare application designed to simplify doctor discovery, appointment booking, medical records, prescriptions, and online consultations.',
      tools: ['Figma', 'Figma AI', 'Dribbble', 'Canva', 'Behance'],
      floatingMarks: ['Fg', 'UX', 'Rx'],
      highlights: [
        'Doctor discovery, profile & transparent consultation fees',
        'Appointment booking, management & video consultations',
        'Medical records, digital prescriptions & lab reports',
        'Family profiles & granular privacy controls',
      ],
      link: null,
      linkPendingNote: 'Figma prototype link will be added once published.',
      buttonLabel: 'Inspect Case Study',
      gradient: 'from-[#047857] via-[#0D9488] to-[#064E3B]',
      accent: '#5EEAD4',
      mockupType: 'carewise',
    },
    {
      assetId: 'project-e-stationery',
      number: '04',
      title: 'E-Stationery App',
      tagline: 'Online Xerox, Stationery Ordering & Firestore Tracking',
      category: 'Mobile App UI/UX',
      description:
        'An online Xerox and stationery ordering application designed to simplify stationery purchases, order management, and real-time order tracking.',
      tools: ['Figma', 'Flutter', 'Firebase Firestore'],
      floatingMarks: ['Fl', 'Fb', 'Fg'],
      highlights: [
        'User-friendly product browsing & ordering interface',
        'Real-time order placement & status tracking',
        'Firebase Firestore live synchronization',
        'Administrative order management workflow',
      ],
      link: null,
      linkPendingNote: 'Live repository & case study gallery coming soon.',
      buttonLabel: 'Inspect Project',
      gradient: 'from-[#B45309] via-[#D97706] to-[#451A03]',
      accent: '#FDE68A',
      mockupType: 'stationery',
    },
  ],
};

export const contactSection = {
  assetId: 'contact-mark',
  superHeadingLine1: "LET'S WORK",
  superHeadingLine2: 'TOGETHER',
  cardTitle: 'Contact Form',
  subtitlePrefix: 'Please contact me directly at',
  subtitleSuffix: 'or drop your info here.',
  privacyNote: "I'll never share your data with anyone else.",
  submitLabel: 'Send Message',
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  footerCopyright: '© 2026 Mohanasundar S. All rights reserved.',
};
