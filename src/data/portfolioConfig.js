/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update your personal details, links, project URLs, employment dates,
 * and contact endpoint here. All components read from this single file.
 */

export const profile = {
  name: 'Hari Krishnan',
  shortLogo: 'HK',
  title: 'Junior Freelance Software Developer',
  headline: 'Building Mobile Applications and Web Solutions for Businesses.',
  heroSubheading:
    'I build mobile applications and web solutions using modern technologies.',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  availabilityNote: 'Available for freelance & entry-level collaborations',

  introduction: [
    'I am a Computer Engineering graduate interested in developing practical software solutions through mobile application development, web technologies, and backend integration.',
    'I have hands-on project experience building food ordering and college management applications using Flutter, Dart, REST APIs, and database technologies.',
    'I enjoy solving technical problems, exploring new technologies, and developing applications that address real-world requirements.',
    'I also use AI-assisted development tools to improve productivity, debugging, and implementation while understanding, reviewing, and testing the generated code.',
  ],

  careerObjective:
    'To collaborate with businesses, startups, and individuals to develop useful, reliable, and user-friendly software solutions.',
}

export const aboutHighlights = [
  {
    title: 'Engineering Foundation',
    description:
      'Computer Engineering graduate with practical knowledge of Java, SQL, and software development fundamentals.',
    icon: 'GraduationCap',
  },
  {
    title: 'Mobile & API Focus',
    description:
      'Hands-on experience building Flutter and Dart applications integrated with REST APIs and databases.',
    icon: 'Smartphone',
  },
  {
    title: 'Growing Full-Stack Interest',
    description:
      'Actively developing skills across React.js frontend interfaces, Spring Boot backends, and Git/GitHub workflows.',
    icon: 'Layers',
  },
  {
    title: 'Responsible AI Workflow',
    description:
      'Uses AI-assisted tools for faster debugging and drafting while carefully reviewing, understanding, and testing code.',
    icon: 'Sparkles',
  },
]

export const contactConfig = {
  email: 'vhkrish03@gmail.com',
  emailIsPlaceholder: false,

  linkedinUrl: 'https://www.linkedin.com/in/harikrishnan385',
  linkedinLabel: 'linkedin.com/in/harikrishnan385',

  githubUrl: 'https://github.com/Vhkrish03',
  githubLabel: 'github.com/Vhkrish03',

  formEndpoint: 'https://formspree.io/f/xdezyadl',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const skillCategories = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: 'Smartphone',
    description: 'Cross-platform mobile interfaces and application workflows.',
    skills: ['Flutter', 'Dart'],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    description: 'Core languages used for application and problem-solving work.',
    skills: ['Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    description: 'Responsive web pages and component-based user interfaces.',
    skills: ['React.js', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    description: 'Server-side fundamentals and connecting apps to external APIs.',
    skills: ['Spring Boot', 'REST API integration'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    description: 'Relational data modelling, queries, and basic persistence.',
    skills: ['MySQL', 'SQL'],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    icon: 'Wrench',
    description: 'Version control, build tooling, environments, and cloud basics.',
    skills: ['Git', 'GitHub', 'Maven', 'Jenkins', 'Linux', 'Google Cloud'],
  },
]

export const projects = [
  {
    id: 'food-mart',
    type: 'project',
    badge: 'Project 01',
    title: 'Food Mart – Food Ordering Management System',
    description:
      'A food ordering application developed to support food browsing and ordering workflows.',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Git', 'GitHub'],
    screenshotUrl: '/images/Saffood Orange Cloche Logo.png',
    screenshotAlt: 'Food Mart food ordering application logo and preview',
    screenshotPlaceholderLabel: 'Food Mart App',
    // Add real URLs below to activate the buttons
    githubUrl: '',
    liveUrl: 'https://www.figma.com/proto/3RKC8F86UCqTllTmGJtskG/saffood-app?node-id=15-817&t=ZpA0sofGkIfjWheg-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    note: '',
    visualVariant: 'food-mart',
  },
  {
    id: 'college-erp',
    type: 'project',
    badge: 'Project 02',
    title: 'College ERP Management System',
    description:
      'A college management application developed to support digital management workflows and different user roles.',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Git', 'GitHub'],
    screenshotUrl: '/images/college_illustration.png',
    screenshotAlt: 'College ERP Management System illustration',
    screenshotPlaceholderLabel: 'College ERP App',
    // Add real URLs below to activate the buttons
    githubUrl: 'https://github.com/Vhkrish03/erp_saf_backend',
    liveUrl: '',
    note: '',
    visualVariant: 'college-erp',
  },
  {
    id: 'arox-experience',
    type: 'experience',
    badge: 'Professional Experience',
    title: 'AROX – Professional Application Development Experience',
    description:
      'Contributed to application development at Sparkh Infotech as an Application Developer.',
    technologies: ['Sparkh Infotech', 'Application Developer', 'AROX Application'],
    screenshotUrl: '',
    screenshotAlt: 'Confidential work notice for AROX application experience',
    screenshotPlaceholderLabel: 'Private / Proprietary Work',
    githubUrl: '',
    liveUrl: '',
    confidentialNote:
      'Proprietary source code, confidential business information, and restricted screenshots are intentionally omitted. This entry reflects professional experience rather than a publicly available project.',
    visualVariant: 'arox',
  },
]

export const experiences = [
  {
    id: 'sparkh-infotech',
    company: 'Sparkh Infotech',
    role: 'Application Developer',
    project: 'AROX Application',
    duration: 'Mar 2026 – Sep 2026',
    durationIsPlaceholder: false,
    location: 'Chennai · Remote',
    locationIsPlaceholder: false,
    summary:
      'Contributed to the development of the AROX application as an Application Developer at Sparkh Infotech.',
    responsibilities: [
      'Assisted in developing and implementing application features based on project requirements.',
      'Worked on application functionality, code modifications, and debugging to improve overall performance.',
      'Collaborated on application development tasks and worked towards delivering functional requirements.'
      ],
  },
]

export const services = [
  {
    id: 'flutter-dev',
    title: 'Flutter Mobile Application Development',
    description:
      'Building clean, functional Android and cross-platform mobile apps with Flutter and Dart tailored to clear project requirements.',
    icon: 'Smartphone',
  },
  {
    id: 'web-dev',
    title: 'Responsive Website Development',
    description:
      'Creating modern, mobile-friendly websites and landing pages using React.js, HTML, CSS, and Tailwind CSS.',
    icon: 'Globe',
  },
  {
    id: 'api-integration',
    title: 'REST API Integration',
    description:
      'Connecting mobile and web interfaces to existing REST APIs with proper data handling, loading states, and error feedback.',
    icon: 'Plug',
  },
  {
    id: 'ui-dev',
    title: 'Application UI Development',
    description:
      'Translating wireframes or basic requirements into structured, readable, and easy-to-navigate application screens.',
    icon: 'LayoutDashboard',
  },
  {
    id: 'bug-fixing',
    title: 'Bug Fixing and Maintenance',
    description:
      'Investigating UI glitches, API issues, and minor logic bugs to keep existing Flutter or web applications reliable.',
    icon: 'Wrench',
  },
  {
    id: 'db-integration',
    title: 'Basic Database Integration',
    description:
      'Supporting straightforward relational data storage and SQL/MySQL queries for small applications and backend workflows.',
    icon: 'Database',
  },
]

export const workProcess = [
  {
    step: '01',
    title: 'Understand Requirements',
    description:
      'Clarify the goal, target users, core features, and timeline before writing code.',
    icon: 'MessageSquare',
  },
  {
    step: '02',
    title: 'Plan the Solution',
    description:
      'Outline screens, data flow, API needs, and a practical step-by-step build plan.',
    icon: 'ClipboardList',
  },
  {
    step: '03',
    title: 'Develop the Application',
    description:
      'Implement clean, modular code using version control with regular progress updates.',
    icon: 'Code2',
  },
  {
    step: '04',
    title: 'Test and Debug',
    description:
      'Check responsiveness, core user flows, API responses, and fix issues carefully.',
    icon: 'Bug',
  },
  {
    step: '05',
    title: 'Deliver the Project',
    description:
      'Hand over the tested build, source code, and basic documentation for next steps.',
    icon: 'Rocket',
  },
]

