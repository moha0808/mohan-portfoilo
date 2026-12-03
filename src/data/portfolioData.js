export const personalInfo = {
  brandName: 'MOHANASUNDAR®',
  fullName: 'Mohanasundar S',
  title: 'UI/UX Designer | Data Analytics | Technical Trainer',
  tagline: 'Designing Meaningful Experiences. Turning Data Into Insights.',
  altStatement:
    'I transform ideas into intuitive digital experiences and data into meaningful decisions.',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 63836 34491',
  phoneHref: 'tel:+916383634491',
  email: 'mohanasundars909@gmail.com',
  emailHref: 'mailto:mohanasundars909@gmail.com',
  availability: 'AVAILABLE FOR OPPORTUNITIES',
  resumeUrl: null, // Replace with actual PDF URL (e.g., '/Mohanasundar_S_Resume.pdf') when ready
};

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const heroData = {
  intro: "HELLO, I'M MOHANASUNDAR",
  headlinePrefix: 'Designing ',
  headlineHighlight: 'Digital Experiences',
  headlineSuffix: ' That Make an Impact.',
  description:
    "I'm a UI/UX Designer and Data Analytics Professional passionate about creating intuitive digital products, transforming complex data into actionable insights, and helping people learn technology.",
  primaryCta: 'Explore My Work',
  secondaryCta: "Let's Connect",
  pillars: ['UI/UX Design', 'Data Analytics', 'Technical Training'],
};

export const aboutData = {
  label: '01 — ABOUT ME',
  heading: 'Creative Thinking Meets Analytical Intelligence.',
  paragraphs: [
    "I'm Mohanasundar S, a UI/UX Designer, Data Analytics Professional, and Technical Trainer based in Chennai, Tamil Nadu, India.",
    'I enjoy understanding user problems, designing intuitive digital experiences, and using data to make informed decisions. Alongside my design and analytics work, I have conducted practical technical training sessions for 1,000+ students across Tamil Nadu, Pondicherry, and Andhra Pradesh, helping learners master real-world technologies.',
  ],
  stats: [
    { value: 1, suffix: '+', label: 'Years Experience' },
    { value: 10, suffix: '+', label: 'Projects' },
    { value: 5, suffix: '+', label: 'Clients' },
    {
      value: 1000,
      suffix: '+',
      label: 'Students',
      sublabel: 'Across Tamil Nadu, Pondicherry & Andhra Pradesh',
    },
  ],
};

export const servicesData = {
  label: '02 — WHAT I DO',
  heading: 'Turning Ideas Into Meaningful Solutions.',
  items: [
    {
      number: '01',
      title: 'UI/UX DESIGN',
      iconKey: 'figma',
      description:
        'I design intuitive, accessible, and visually engaging digital products focused on user needs and business goals.',
      deliverables: [
        'UI Design',
        'UX Research',
        'Wireframing',
        'Prototyping',
        'Design Systems',
        'Responsive Design',
        'Interaction Design',
        'Usability Testing',
      ],
    },
    {
      number: '02',
      title: 'DATA ANALYTICS',
      iconKey: 'analytics',
      description:
        'I transform raw data into meaningful insights through data cleaning, analysis, visualization, and interactive dashboards.',
      deliverables: [
        'Data Cleaning',
        'Exploratory Data Analysis',
        'Dashboard Development',
        'Data Visualization',
        'KPI Analysis',
        'Excel Reporting',
        'Power BI',
        'Python Analytics',
      ],
    },
    {
      number: '03',
      title: 'TECHNICAL TRAINING',
      iconKey: 'training',
      description:
        'I help students and aspiring professionals build practical technical knowledge through hands-on learning and real-world projects.',
      deliverables: [
        'UI/UX Training',
        'Data Analytics Training',
        'Excel Training',
        'Power BI Training',
        'Python Fundamentals',
        'Project Mentoring',
        'Technical Workshops',
      ],
    },
  ],
};

export const skillsData = {
  label: '03 — MY EXPERTISE',
  heading: 'Tools I Use to Bring Ideas to Life.',
  categories: [
    {
      title: 'UI/UX DESIGN',
      accent: 'Design Craft',
      items: [
        'Figma',
        'Adobe XD',
        'Wireframing',
        'Prototyping',
        'Design Systems',
        'User Flows',
        'Information Architecture',
        'Responsive Design',
        'Interaction Design',
      ],
    },
    {
      title: 'UX RESEARCH',
      accent: 'Human Insight',
      items: [
        'User Research',
        'User Personas',
        'Customer Journey Mapping',
        'Usability Testing',
        'Accessibility',
        'Heuristic Evaluation',
        'Design Thinking',
      ],
    },
    {
      title: 'DATA ANALYTICS',
      accent: 'Analytical Depth',
      items: [
        'Microsoft Excel',
        'Power BI',
        'SQL',
        'Python',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
        'Tableau',
        'Exploratory Data Analysis',
      ],
    },
    {
      title: 'TOOLS',
      accent: 'Workflow & Stack',
      items: [
        'Jira',
        'Miro',
        'Canva',
        'Dribbble',
        'Flutter',
        'Provider & BLoC',
        'REST APIs',
        'Firebase Firestore',
        'Jupyter Notebook',
      ],
    },
    {
      title: 'SOFT SKILLS',
      accent: 'Collaboration & Mentorship',
      items: [
        'Communication',
        'Collaboration',
        'Analytical Thinking',
        'Problem Solving',
        'Critical Thinking',
        'Attention to Detail',
        'Time Management',
        'Presentation',
      ],
    },
  ],
};

export const projectsData = {
  label: '04 — SELECTED WORK',
  heading: 'A Collection of Ideas, Designs & Insights.',
  items: [
    {
      number: '01',
      id: 'loan-analysis',
      category: 'DATA ANALYTICS',
      title: 'Loan Analysis',
      description:
        'A comprehensive loan analytics project focused on borrower demographics, loan characteristics, credit risk, and default patterns using Python, Excel, and Power BI.',
      tools: [
        'Python',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
        'Excel',
        'Power BI',
        'Jupyter Notebook',
      ],
      highlightsLabel: 'Project Highlights',
      highlights: [
        'Borrower demographic analysis',
        'Income and employment analysis',
        'Debt-to-income ratio analysis',
        'Loan amount and interest rate analysis',
        'Credit risk and charge-off analysis',
        'Interactive Power BI dashboard',
        'Excel PivotTables and dashboard development',
        'VLOOKUP and XLOOKUP data matching',
      ],
      link: 'https://github.com/moha0808/Loan-analysis',
      isExternalLink: true,
      buttonLabel: 'View GitHub Project',
      mockupType: 'analytics',
    },
    {
      number: '02',
      id: 'carewise',
      category: 'UI/UX DESIGN',
      title: 'CareWise – Healthcare Appointment App',
      description:
        'A patient-first healthcare application designed to simplify doctor discovery, appointment booking, medical records, prescriptions, and online consultations.',
      tools: ['Figma', 'Figma AI', 'Dribbble', 'Canva', 'Behance'],
      highlightsLabel: 'Key Features',
      highlights: [
        'Doctor discovery',
        'Doctor profile and consultation fees',
        'Appointment booking',
        'Appointment management',
        'Medical records',
        'Digital prescriptions',
        'Lab reports',
        'Video consultation',
        'Family profiles',
        'Privacy settings',
      ],
      link: null, // Add actual Figma design URL when available
      isExternalLink: false,
      linkPendingNote: 'Figma prototype link will be added once published.',
      buttonLabel: 'View Case Study',
      mockupType: 'carewise',
    },
    {
      number: '03',
      id: 'e-stationery',
      category: 'MOBILE APP UI/UX',
      title: 'E-Stationery – Online Ordering Application',
      description:
        'An online Xerox and stationery ordering application designed to simplify stationery purchases, order management, and real-time order tracking.',
      tools: ['Figma', 'Flutter', 'Firebase Firestore'],
      highlightsLabel: 'Project Highlights',
      highlights: [
        'User-friendly ordering interface',
        'Product browsing',
        'Order placement',
        'Real-time order tracking',
        'Firebase Firestore integration',
        'Administrative management',
      ],
      link: null, // Add project repository or case study URL when available
      isExternalLink: false,
      linkPendingNote: 'Live link & case study gallery coming soon.',
      buttonLabel: 'View Project',
      mockupType: 'stationery',
    },
    {
      number: '04',
      id: 'newagenxt-agency-platform',
      category: 'UI/UX DESIGN · SAAS WEB',
      title: 'NEWAGENXT Agency Platform',
      description:
        'Next-generation digital agency platform and SaaS product website design with modern layout hierarchy and dynamic aesthetics.',
      tools: ['Figma', 'Design Systems', 'SaaS Web UI', 'Responsive Design'],
      highlightsLabel: 'Design Highlights',
      highlights: [
        'Modern agency layout hierarchy',
        'SaaS product showcase architecture',
        'Dynamic editorial visual aesthetics',
        'Reusable Figma component system',
      ],
      link: 'https://www.figma.com/design/J1xzLxpQj3rxf69M2UlBEt/NEWAGENXT?m=auto&t=FXYE2eevppR7hkIU-1',
      isExternalLink: true,
      buttonLabel: 'View Figma Design',
      mockupType: 'newagenxt',
    },
    {
      number: '05',
      id: 'ecoloop-sustainability-marketplace',
      category: 'UI/UX DESIGN · MARKETPLACE',
      title: 'EcoLoop – Sustainability Marketplace',
      description:
        'A sustainability-focused marketplace experience crafted in Figma to connect eco-conscious buyers and sellers through clean product discovery, impact transparency, and circular commerce flows.',
      tools: ['Figma', 'Marketplace UX', 'Design Systems', 'Prototyping'],
      highlightsLabel: 'Design Highlights',
      highlights: [
        'Eco-conscious marketplace discovery',
        'Circular product listing architecture',
        'Sustainability impact indicators',
        'Reusable Figma component library',
      ],
      link: 'https://www.figma.com/design/5Kqib3UraKhsutCUksfA1y/EcoLoop-%E2%80%93-Sustainability-Marketplace?node-id=0-1&t=ygHsJvvDQ41F2Wi2-1',
      isExternalLink: true,
      buttonLabel: 'View Figma Design',
      mockupType: 'ecoloop',
    },
    {
      number: '06',
      id: 'stockflow-enterprise-inventory',
      category: 'UI/UX DESIGN · ENTERPRISE SAAS',
      title: 'StockFlow – Enterprise Inventory Management',
      description:
        'An enterprise inventory management SaaS interface designed in Figma for clear stock visibility, warehouse tracking, supplier coordination, and operational decision-making.',
      tools: ['Figma', 'Enterprise SaaS', 'Dashboard UI', 'Design Systems'],
      highlightsLabel: 'Design Highlights',
      highlights: [
        'Enterprise inventory overview dashboard',
        'SKU & warehouse tracking hierarchy',
        'Low-stock alert & reorder workflows',
        'Scalable SaaS design system tokens',
      ],
      link: 'https://www.figma.com/design/cQE7dJaTgPrpr9MH0IQy9r/StockFlow-%E2%80%93-Enterprise-Inventory-Management?node-id=0-1&t=y3Svpc5wONQOmYKr-1',
      isExternalLink: true,
      buttonLabel: 'View Figma Design',
      mockupType: 'stockflow',
    },
  ],
};

export const processData = {
  label: '05 — MY PROCESS',
  heading: 'From Understanding to Execution.',
  steps: [
    {
      step: '01',
      title: 'DISCOVER',
      description:
        'Understand the problem, users, business requirements, and project goals.',
    },
    {
      step: '02',
      title: 'RESEARCH',
      description:
        'Conduct research, competitor analysis, and identify user expectations.',
    },
    {
      step: '03',
      title: 'DEFINE',
      description:
        'Create user personas, user journeys, information architecture, and project strategy.',
    },
    {
      step: '04',
      title: 'DESIGN',
      description:
        'Develop wireframes, UI screens, prototypes, and design systems.',
    },
    {
      step: '05',
      title: 'ANALYZE',
      description:
        'Work with data, identify patterns, create visualizations, and evaluate insights.',
    },
    {
      step: '06',
      title: 'IMPROVE',
      description:
        'Conduct testing, gather feedback, and continuously improve the solution.',
    },
  ],
};

export const experienceData = {
  label: '06 — EXPERIENCE',
  heading: 'My Professional Journey.',
  items: [
    {
      index: '01',
      company: 'VEI Technologies',
      position: 'UI/UX Designer & Technical Trainer',
      location: 'Chennai',
      duration: 'January 2025 – Present',
      isCurrent: true,
      responsibilities: [
        'Designed intuitive web and mobile interfaces using Figma.',
        'Maintained consistent design systems, layouts, typography, and visual components.',
        'Conducted UX research, user interviews, and usability testing.',
        'Delivered practical UI/UX Design and Data Analytics workshops.',
        'Trained learners in prototyping and responsive design.',
        'Analyzed data and developed interactive Power BI dashboards.',
        'Applied a data-informed approach to design decisions.',
      ],
    },
    {
      index: '02',
      company: 'Airtory Interactive',
      position: 'Design Intern',
      location: 'Bangalore',
      duration: 'September 2024 – December 2024',
      isCurrent: false,
      responsibilities: [
        'Created 20+ high-fidelity wireframes and interactive prototypes using Figma and Adobe XD.',
        'Streamlined design-to-development handoff time by 25%.',
        'Collaborated with an 8-member cross-functional team.',
        'Delivered 15+ production-ready advertising interfaces.',
        'Designed affiliate marketing creatives, carousel posts, and collections.',
      ],
    },
    {
      index: '03',
      company: 'Teckzy Research',
      position: 'Flutter Developer',
      location: 'Contract | Remote',
      duration: 'Apr 2024 – Jun 2024',
      isCurrent: false,
      responsibilities: [
        'Built cross-platform mobile applications using Flutter and Firebase.',
        'Implemented state management with Provider and BLoC.',
        'Integrated REST APIs and optimized mobile app performance.',
      ],
    },
    {
      index: '04',
      company: 'Redmind Technologies',
      position: 'UI/UX Design Intern',
      location: 'Namakkal, Tamil Nadu',
      duration: 'December 2023 – April 2024',
      isCurrent: false,
      responsibilities: [
        'Completed a four-month UI/UX Design internship.',
        'Worked on interface design and prototyping.',
        'Developed practical experience with user-centered design workflows.',
      ],
    },
  ],
};

export const educationData = {
  label: '07 — EDUCATION',
  heading: 'Academic Background.',
  degree: 'B.Tech – Artificial Intelligence & Data Science',
  institution: 'Muthayammal Engineering College, Namakkal',
  duration: '2020 – 2024',
  achievementLabel: 'Academic Achievement',
  cgpa: '8.9 / 10',
};

export const achievementsData = {
  label: '08 — ACHIEVEMENTS',
  heading: 'Certifications & Milestones.',
  items: [
    {
      title: 'UI/UX Design Internship – Redmind Technologies (4 Months)',
      category: 'Industry Experience',
      icon: 'award',
    },
    {
      title: 'Digital Marketing Course Certification – Coursera',
      category: 'Certification',
      icon: 'badge',
    },
    {
      title:
        'Trained and mentored 1,000+ students in UI/UX Design and Data Analytics across Tamil Nadu, Pondicherry, and Andhra Pradesh',
      category: 'Technical Training',
      icon: 'users',
    },
    {
      title: 'Developed interactive Power BI dashboards',
      category: 'Data Analytics',
      icon: 'chart',
    },
    {
      title: 'Applied UX research and usability testing to improve digital experiences',
      category: 'UX Craft',
      icon: 'sparkles',
    },
  ],
};

export const testimonialsData = {
  label: '09 — TESTIMONIALS',
  heading: 'Words That Inspire My Work.',
  disclaimer:
    'Sample placeholder entries below — genuine client, colleague, and learner testimonials will be added here.',
  items: [
    {
      id: 1,
      isPlaceholder: true,
      quote:
        '[Sample Placeholder] Working with Mohanasundar brought clarity to both our product user flows and our reporting metrics. His wireframes and usability feedback made engineering handoffs noticeably smoother.',
      name: 'Client / Collaborator Name',
      designation: 'Product Lead (Sample Role)',
      organization: 'Partner Organization (Placeholder)',
      initials: 'CC',
    },
    {
      id: 2,
      isPlaceholder: true,
      quote:
        '[Sample Placeholder] The hands-on UI/UX and Power BI sessions broke down complex workflows into practical exercises we could immediately apply to portfolio projects.',
      name: 'Workshop Learner Name',
      designation: 'UI/UX & Analytics Trainee (Sample Role)',
      organization: 'Training Cohort (Placeholder)',
      initials: 'WL',
    },
    {
      id: 3,
      isPlaceholder: true,
      quote:
        '[Sample Placeholder] A rare combination of visual design sensitivity and analytical rigor. He translates raw datasets into decision-ready dashboards while keeping the end user front and center.',
      name: 'Team Mentor Name',
      designation: 'Senior Designer / Analyst (Sample Role)',
      organization: 'Design & Tech Team (Placeholder)',
      initials: 'TM',
    },
  ],
};

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/mohanasundar-s-81b960220/',
    placeholderNote: 'LinkedIn profile',
    showInFooter: true,
  },
  {
    name: 'Behance',
    url: 'https://www.behance.net/20ad033mohansu',
    placeholderNote: 'Behance portfolio',
    showInFooter: true,
  },
  {
    name: 'Portfolio',
    url: '#projects',
    placeholderNote: 'Selected Work section',
    showInFooter: false,
  },
  {
    name: 'GitHub',
    url: 'https://github.com/moha0808',
    placeholderNote: 'GitHub profile',
    showInFooter: true,
  },
];

export const contactData = {
  label: "10 — LET'S CONNECT",
  heading: "Have a Project in Mind? Let's Create Something Great.",
  description:
    "I'm always interested in discussing creative ideas, design opportunities, analytics projects, and technical training collaborations.",
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};
