/**
 * Central portfolio data — generated from Nikhil Kumar's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Nikhil Kumar',
  displayName: 'Nikhil Kumar',
  firstName: 'NIKHIL',
  seriesTag: 'THE SERIES',
  originalLabel: 'A NIKHIL ORIGINAL',
  role: 'Full-Stack & AI/ML Developer',
  tagline: ['Full-Stack Developer', 'AI / ML', 'AWS'],
  intro:
    'A B.Tech CSE-DS undergraduate at ABES Institute of Technology with hands-on experience in full-stack web development and AI/ML, building with Python, Java, React, Spring Boot, REST APIs, AWS and Docker.',
  location: 'Ghaziabad, Uttar Pradesh',
  email: 'nikhilpatel2007ab@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/nikhil-kumar-74437526b/',
    github: 'https://github.com/patelnikhil5245-blip',
  },
  resumePdf: '/assets/Nikhil_Kumar_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Nikhil Kumar portrait',
  },
  interests: ['AI Agents & RAG', 'AWS & DevOps', 'Full-Stack Systems'],
};

export const education = [
  {
    school: 'ABES Institute of Technology',
    place: 'Ghaziabad',
    degree: 'B.Tech CSE-DS — Computer Science and Engineering (Data Science)',
    period: 'August 2024 – Present',
    score: 'SGPA 8.5',
  },
];

export const experience = [
  {
    company: 'ABES AWS Builder Group',
    role: 'Tech Coordinator',
    place: 'Ghaziabad',
    period: 'September 2026 – Present',
    points: [
      'Coordinate technical workshops and hands-on AWS sessions for 50+ students.',
      'Collaborate with a 5-member core team to organize 3+ technical events and promote peer learning.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'libryos',
    title: 'LibryOS',
    year: '2026',
    genre: 'SaaS • Java • Spring Boot',
    logline: 'A study-library management SaaS for self-study libraries, reading halls and study centres.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL'],
    build: [
      'Building a SaaS platform concept to digitize operations for self-study libraries, reading halls and study centres.',
      'Developing backend foundations including user and role structures with Java and Spring Boot.',
      'Planning student records, fee workflows, seat and shift management, and operational visibility.',
    ],
    features: [
      'User and role structures',
      'Student records',
      'Fee workflows',
      'Seat and shift management',
      'Operational visibility',
    ],
    metrics: [
      { value: 'SaaS', label: 'library operations product' },
      { value: 'Java', label: 'Spring Boot backend' },
      { value: 'RBAC', label: 'user and role foundations' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'trendcast-ai',
    title: 'TrendCast AI',
    year: '2026',
    genre: 'Data Science • ML • Forecasting',
    logline: 'A demand-forecasting solution for small clothing and retail sellers.',
    stack: ['Python', 'Machine Learning', 'Scikit-learn'],
    build: [
      'Defining a demand-forecasting solution to reduce unsold inventory for small clothing and retail sellers.',
      'Considering sales history and contextual signals such as seasonality, weather, weekends and festivals.',
      'Planning 5-, 7- and 30-day forecasts, stock insights and reorder recommendations; model implementation is in progress.',
    ],
    features: [
      'Seasonality and sales signals',
      'Weather and calendar context',
      '5 / 7 / 30-day forecasts',
      'Stock insights',
      'Reorder recommendations',
    ],
    metrics: [
      { value: '5/7/30', label: 'forecast horizons' },
      { value: 'ML', label: 'retail demand model' },
      { value: 'Planned', label: 'implementation status' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'parabank-automation',
    title: 'ParaBank Test Automation',
    year: '2026',
    genre: 'QA • Selenium • TestNG',
    logline: 'Automated test coverage for the ParaBank web application.',
    stack: ['Java', 'Selenium', 'TestNG', 'Maven'],
    build: [
      'Working on automated test coverage using Selenium WebDriver and TestNG.',
      'Organizing test code by functional modules including authentication, accounts, fund transfer and bill payment.',
      'Using Maven for project build and test execution.',
    ],
    features: [
      'Authentication coverage',
      'Account workflows',
      'Fund transfer',
      'Bill payment',
      'Maven test execution',
    ],
    metrics: [
      { value: 'Selenium', label: 'browser automation' },
      { value: 'TestNG', label: 'test organization' },
      { value: 'Maven', label: 'build and execution' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    year: '2026',
    genre: 'Frontend • Responsive UI',
    logline: 'A responsive recreation of Netflix core layout and content rails.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    build: [
      'Built a fully responsive UI with 5+ sections including navbar, hero banner, movie carousels and footer.',
      'Implemented CSS Grid, Flexbox and media queries across mobile, tablet and desktop breakpoints.',
    ],
    features: [
      '5+ portfolio sections',
      'Navbar and hero banner',
      'Movie carousels',
      'Footer',
      'Three responsive breakpoints',
    ],
    metrics: [
      { value: '5+', label: 'interface sections' },
      { value: '3', label: 'responsive breakpoints' },
      { value: 'Grid', label: 'Flexbox layout' },
    ],
    palette: { from: '#18030a', via: '#7d0718', to: '#09070a', accent: '#ff3d5a' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'codechef-hackerrank',
    title: 'Competitive Coder',
    org: 'LeetCode • Codeforces • CodeChef • HackerRank',
    detail: '1★ coder on CodeChef and 5★ in Problem Solving on HackerRank.',
    laurel: 'Coding Rankings',
  },
  {
    id: 'problems-solved',
    title: '900+ Solved',
    org: 'Across Coding Platforms',
    detail: 'Solved 350+ problems on LeetCode and 900+ across LeetCode, GFG, CodeChef and other platforms.',
    laurel: 'DSA Practice',
  },
  {
    id: 'hackathons',
    title: '3+ Hackathons',
    org: 'Including Smart India Hackathon',
    detail: 'Participated in 3+ hackathons, including the Smart India Hackathon.',
    laurel: 'Hackathon Experience',
  },
  {
    id: 'aws-coordinator',
    title: 'AWS Tech Coordinator',
    org: 'AWS Builder Group',
    detail: 'Coordinate technical workshops for 50+ students and collaborate with a 5-member core team.',
    laurel: 'Community Leadership',
  },
  {
    id: 'academic',
    title: 'SGPA 8.5',
    org: 'B.Tech CSE-DS',
    detail: 'Computer Science and Engineering (Data Science) at ABES Institute of Technology.',
    laurel: 'Academic Progress',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'Cisco', name: 'CCNA: Cisco Certified Network Associate', link: '#' },
  { issuer: 'Google', name: 'Google Analytics Certification', link: '#' },
  { issuer: 'CodeChef', name: 'Data Structures & Algorithms', link: '#' },
  { issuer: 'Python', name: 'Infosys Certification', link: '#' },
  { issuer: 'GeeksforGeeks', name: 'Java Certification', link: '#' },
  { issuer: 'Infosys', name: 'Object-Oriented Programming', link: '#' },
  { issuer: 'ISRO', name: 'AI/ML Certification', link: '#' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages',
    skills: [
      { name: 'C', mono: 'C' },
      { name: 'C++', mono: 'C+' },
      { name: 'Python', mono: 'Py' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Java', mono: 'Jv' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'React.js', mono: 'Re' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'TypeScript', mono: 'Ts' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    subtitle: 'Models, agents & retrieval',
    skills: [
      { name: 'Machine Learning', mono: 'Ml' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'Deep Learning', mono: 'Dl' },
      { name: 'Transformers', mono: 'Tr' },
      { name: 'LLMs', mono: 'Lm' },
      { name: 'Generative AI', mono: 'Ge' },
      { name: 'RAG', mono: 'Rg' },
      { name: 'LangChain', mono: 'Lc' },
      { name: 'LangGraph', mono: 'Lg' },
      { name: 'AI Agents', mono: 'Aa' },
      { name: 'MCP', mono: 'Mc' },
      { name: 'FastAPI', mono: 'Fa' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    subtitle: 'Shipping & architecture',
    skills: [
      { name: 'AWS', mono: 'Aw' },
      { name: 'EC2', mono: 'Ec' },
      { name: 'EBS', mono: 'Eb' },
      { name: 'S3', mono: 'S3' },
      { name: 'IAM', mono: 'Ia' },
      { name: 'VPC', mono: 'Vp' },
      { name: 'Docker', mono: 'Dk' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Indexing • Normalization',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'Mongoose', mono: 'Mo' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Computer Networks', mono: 'Cn' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'OOPs', mono: 'Oo' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, security & architecture',
    skills: [
      { name: 'Spring Boot', mono: 'Sb' },
      { name: 'RESTful APIs', mono: 'Ap' },
      { name: 'JWT Authentication', mono: 'Jw' },
      { name: 'RBAC', mono: 'Rb' },
      { name: 'Middleware', mono: 'Mi' },
      { name: 'MVC Architecture', mono: 'Mv' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['LibryOS', 'ParaBank Test Automation', 'GeeksforGeeks Java Certification'],
  Python: ['TrendCast AI', 'Infosys Python Certification'],
  C: ['Programming fundamentals'],
  'C++': ['Programming fundamentals'],
  'React.js': ['Frontend development', 'Netflix Clone'],
  HTML: ['Netflix Clone'],
  CSS: ['Netflix Clone'],
  JavaScript: ['Netflix Clone'],
  'Spring Boot': ['LibryOS'],
  'RESTful APIs': ['Full-stack development', 'LibryOS'],
  'JWT Authentication': ['Full-stack development'],
  RBAC: ['LibryOS'],
  MongoDB: ['Backend development'],
  PostgreSQL: ['LibryOS'],
  Docker: ['Cloud and DevOps skills'],
  AWS: ['AWS Builder Group', 'CCNA certification'],
  DSA: ['900+ problems solved', 'CodeChef DSA certification'],
  'Machine Learning': ['TrendCast AI', 'ISRO AI/ML certification'],
  RAG: ['AI/ML technology stack'],
  LangChain: ['AI/ML technology stack'],
  FastAPI: ['AI/ML technology stack'],
  'Git / GitHub': ['Developer tools'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2024 – Present',
    synopsis: 'Computer Science and Engineering (Data Science) at ABES Institute of Technology, Ghaziabad.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'B.Tech CSE-DS — Computer Science and Engineering (Data Science) — SGPA 8.5.',
        tags: ['B.Tech', 'CSE-DS', 'SGPA 8.5'],
        runtime: 'Aug 2024 – Present',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: AI & Systems',
    period: '2024 – Present',
    synopsis: 'Building a strong foundation in software development, DSA and AI/ML.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'B.Tech CSE-DS undergraduate at ABES Institute of Technology with a current SGPA of 8.5.',
        tags: ['B.Tech', 'CSE-DS', 'SGPA 8.5'],
        runtime: 'Aug 2024 – Present',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The AWS Coordinator',
        description: 'Tech Coordinator for the college AWS Builder Group, organizing workshops and technical events.',
        tags: ['AWS', 'Leadership', 'Workshops'],
        runtime: 'Sep 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Problem Solver',
        description: '350+ problems solved on LeetCode and 900+ across LeetCode, GFG, CodeChef and other platforms.',
        tags: ['DSA', 'LeetCode', 'GFG', 'CodeChef', 'HackerRank'],
        runtime: '900+ problems',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: '2026',
    synopsis: 'Building SaaS, ML, test automation and responsive web experiences.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The SaaS Builder',
        description: 'LibryOS — backend foundations for a study-library management SaaS with Java and Spring Boot.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The ML Builder',
        description: 'TrendCast AI — a planned retail demand forecasting solution using contextual signals.',
        tags: ['Python', 'ML', 'Forecasting'],
        runtime: '2026',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'The QA Engineer',
        description: 'ParaBank Test Automation — Selenium WebDriver, TestNG and Maven across core banking workflows.',
        tags: ['Selenium', 'TestNG', 'Maven'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2026',
    synopsis: 'Four portfolio Originals spanning SaaS, machine learning, automation and frontend development.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The AI Builder',
        description: 'TrendCast AI — defining demand forecasts and reorder recommendations for small retailers.',
        tags: ['Python', 'ML', 'Retail'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Architect',
        description: 'LibryOS — roles, student records, fee workflows, seat and shift management.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Problem Solver',
        description: '900+ problems solved across coding platforms, with 350+ on LeetCode.',
        tags: ['DSA', 'LeetCode', 'CodeChef'],
        runtime: '900+ problems',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The interests on the resume point to the next arc of the story.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Advancing in Generative AI, RAG, LangChain, LangGraph, agents, AWS and Docker.',
        tags: ['GenAI', 'RAG', 'AWS', 'Docker'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Academic foundation', title: 'B.Tech CSE-DS', detail: 'ABES Institute of Technology • SGPA 8.5', palette: violet },
  { label: 'The SaaS Original', title: 'LibryOS', detail: 'Spring Boot • PostgreSQL • library operations', palette: crimson },
  { label: 'The ML Original', title: 'TrendCast AI', detail: '5 / 7 / 30-day retail forecasts', palette: amber },
  { label: 'Automation', title: 'ParaBank', detail: 'Java • Selenium • TestNG • Maven', palette: ocean },
  { label: 'Frontend', title: 'Netflix Clone', detail: '5+ sections • 3 responsive breakpoints', palette: jade },
  { label: 'AWS leadership', title: 'Tech Coordinator', detail: '50+ students • 3+ technical events', palette: amber },
  { label: 'Problems solved', title: '900+', detail: 'Across LeetCode, GFG, CodeChef and more', palette: crimson },
  { label: 'Core stack', title: 'Full-Stack', detail: 'React • Spring Boot • REST APIs • Docker', palette: ocean },
  { label: 'AI stack', title: 'AI / ML', detail: 'RAG • LangChain • Agents • MCP • FastAPI', palette: jade },
  { label: 'Certification', title: 'CCNA', detail: 'Cisco Certified Network Associate', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE-DS',
    lines: ['ABES Institute of Technology, Ghaziabad', 'August 2024 – Present'],
    chips: ['SGPA 8.5'],
  },
  {
    kicker: 'Skills',
    title: 'Build across the stack.',
    lines: ['C, C++, Python, JavaScript, Java', 'React, Tailwind, Spring Boot, MongoDB, PostgreSQL'],
    chips: ['Python', 'Java', 'React', 'Spring Boot', 'Docker', 'AWS'],
  },
  {
    kicker: 'Leadership',
    title: 'AWS Builder Group',
    lines: ['Tech Coordinator · September 2026 – Present', 'Workshops and hands-on AWS sessions for 50+ students', '3+ technical events with a 5-member core team'],
  },
  {
    kicker: 'Projects',
    title: 'Four Originals',
    lines: ['LibryOS — study library management SaaS', 'TrendCast AI — retail demand forecasting', 'ParaBank — Selenium/TestNG automation', 'Netflix Clone — responsive frontend'],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['900+ problems solved across coding platforms', '350+ problems on LeetCode', '1★ CodeChef • 5★ HackerRank Problem Solving'],
  },
  {
    kicker: 'Certified',
    title: 'Certified in 7 Tracks',
    lines: ['Cisco CCNA • Google Analytics', 'Data Structures • Python • Java • OOP • AI/ML'],
  },
  {
    kicker: 'Current mission',
    title: 'AI, cloud and systems',
    lines: ['Generative AI · RAG · LangChain · LangGraph · AI Agents', 'AWS · Docker · Spring Boot · REST APIs'],
  },
];

export type ProfileId = 'nikhil' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'nikhil',
    name: 'Nikhil',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
