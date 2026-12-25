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
  headline: 'Building Mobile Applications and Web Solutions for Businesses',
  heroSubheading:
    "I'm a Computer Engineering graduate with hands-on experience in application development, mobile technologies and web development. I enjoy building practical software solutions, solving technical problems and continuously improving my development skills.",
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  availabilityNote: 'Available for freelance & entry-level collaborations',

  introduction: [
    "I'm a Computer Engineering graduate with practical experience in developing mobile applications and working with web technologies. I've contributed to application development projects and worked on academic and personal projects involving Flutter, Dart, REST APIs and databases.",
    'I enjoy understanding problems, exploring technical solutions and building applications that provide practical value.',
    'I also use AI-assisted development tools to support coding, debugging and problem-solving. I review and understand the generated implementation and use these tools as part of my development workflow.',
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
      'Uses AI-assisted tools to support coding, debugging, and problem-solving while reviewing and understanding the generated implementation.',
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
    id: 'programming-languages',
    title: 'Programming Languages',
    icon: 'Code2',
    description: 'Core languages used across mobile, web, and backend projects.',
    skills: ['Java', 'Dart', 'JavaScript'],
  },
  {
    id: 'mobile-development',
    title: 'Mobile Development',
    icon: 'Smartphone',
    description: 'Cross-platform mobile application screens and workflows.',
    skills: ['Flutter'],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    icon: 'Layout',
    description: 'Responsive web pages and component-based user interfaces.',
    skills: ['React.js', 'HTML', 'CSS'],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    icon: 'Server',
    description: 'Server-side fundamentals and connecting applications to APIs.',
    skills: ['Spring Boot', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    description: 'Relational data modelling, queries, and structured storage.',
    skills: ['MySQL', 'SQL'],
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    icon: 'Wrench',
    description: 'Version control, repository collaboration, and Java build tooling.',
    skills: ['Git', 'GitHub', 'Maven'],
  },
  {
    id: 'additional-exposure',
    title: 'Additional Exposure',
    icon: 'Cloud',
    description: 'Foundational familiarity with CI, command-line environments, and cloud platforms.',
    skills: ['Jenkins', 'Linux', 'Google Cloud'],
    wide: true,
  },
]

export const projects = [
  {
    id: 'saffood',
    badge: 'Project 01',
    title: 'Saffood – Food Ordering Application',
    description:
      'A food ordering application developed to provide users with a convenient way to interact with food ordering services. The project demonstrates mobile application development, interface implementation and integration with backend services.',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Git', 'GitHub'],
    screenshotUrl: '/images/Saffood Orange Cloche Logo.png',
    screenshotAlt: 'Saffood food ordering application logo',
    screenshotPlaceholderLabel: 'Saffood App',
    screenshotSubtext: '',
    screenshotFit: 'contain',
    githubUrl: '',
    githubLabel: 'GitHub Repo',
    frontendGithubUrl: '',
    frontendGithubLabel: 'Frontend Source Code',
    liveUrl:
      'https://www.figma.com/proto/3RKC8F86UCqTllTmGJtskG/saffood-app?node-id=15-817&t=ZpA0sofGkIfjWheg-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    liveLabel: 'View Prototype',
    statusNote: '',
    visualVariant: 'saffood',
  },
  {
    id: 'college-erp',
    badge: 'Project 02',
    title: 'College ERP Management System',
    description:
      'A college management application developed to support academic workflows and information management. The project involved working with application interfaces, backend API integration and structured data management.',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Git', 'GitHub'],
    screenshotUrl: '/images/college_illustration.png',
    screenshotAlt: 'College ERP Management System illustration',
    screenshotPlaceholderLabel: 'College ERP App',
    screenshotSubtext: 'Project screenshots will be added soon.',
    screenshotFit: 'contain',
    githubUrl: 'https://github.com/Vhkrish03/erp_saf_backend',
    githubLabel: 'Backend Source Code',
    frontendGithubUrl: '',
    frontendGithubLabel: 'Frontend Source Code',
    liveUrl: '',
    liveLabel: 'Live Demo',
    statusNote: '',
    visualVariant: 'college-erp',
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
      'Contributed to assigned application development tasks.',
      'Worked on application-related code modifications and implementation changes.',
    ],
    confidentialNote:
      'Proprietary source code, confidential details, and restricted screenshots are not shared publicly.',
  },
]

export const services = [
  {
    id: 'flutter-dev',
    title: 'Flutter Mobile Application Development',
    description:
      'Building clean, functional mobile applications with Flutter and Dart based on clear project requirements and screen flows.',
    icon: 'Smartphone',
  },
  {
    id: 'web-dev',
    title: 'Responsive Website Development',
    description:
      'Creating mobile-friendly websites and portfolio or business pages using React.js, HTML, CSS, and Tailwind CSS.',
    icon: 'Globe',
  },
  {
    id: 'api-integration',
    title: 'REST API Integration',
    description:
      'Connecting mobile or web interfaces to existing REST APIs with clear data display, loading indicators, and error handling.',
    icon: 'Plug',
  },
  {
    id: 'ui-dev',
    title: 'Application UI Development',
    description:
      'Turning basic wireframes or requirements into structured, readable, and easy-to-navigate application screens.',
    icon: 'LayoutDashboard',
  },
]

export const workProcess = [
  {
    step: '01',
    title: 'Understanding Requirements',
    description:
      'Discuss the project goal, core screens, expected features, and scope before development begins.',
    icon: 'MessageSquare',
  },
  {
    step: '02',
    title: 'Planning and Analysis',
    description:
      'Break down the required flows, API needs, and deliverables into a clear implementation plan.',
    icon: 'ClipboardList',
  },
  {
    step: '03',
    title: 'Development and Implementation',
    description:
      'Build the interface and integrations in clean, readable code with regular progress updates.',
    icon: 'Code2',
  },
  {
    step: '04',
    title: 'Testing and Improvements',
    description:
      'Review core user flows and responsive layouts for the agreed scope and resolve reported issues.',
    icon: 'Bug',
  },
  {
    step: '05',
    title: 'Delivery and Support',
    description:
      'Hand over the completed build and source code, with post-delivery support limited to what is agreed for the project.',
    icon: 'Rocket',
  },
]
