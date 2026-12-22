/**
 * Single source of truth for Puja Maharana's developer portfolio.
 * Replace the clearly marked placeholder fields below with your actual
 * email, GitHub, LinkedIn, project links, and screenshot paths from your resume.
 */

export const PERSONAL = {
  name: 'Puja Maharana',
  initials: 'PM',
  role: 'CSE Undergraduate · Frontend & UI/UX Developer',
  headline: 'Building thoughtful digital interfaces where code meets design.',
  shortIntro:
    'I am a Computer Science and Engineering undergraduate passionate about frontend development, UI/UX design, and crafting useful digital experiences. I build responsive web applications, interactive interfaces, and prototypes while exploring Artificial Intelligence and modern software development.',
  location: 'Rayagada, Odisha, India',
  college: 'Roland Institute of Technology, Odisha',
  degree: 'B.Tech in Computer Science and Engineering',
  academicStatus: '3rd Year, 5th Semester',
  graduation: '2028',
  cgpa: '8.6 / 10',

  // TODO: Replace placeholders with your actual contact & profile URLs from your resume
  email: 'puja.maharana.email@example.com',
  emailIsPlaceholder: true,
  github: 'https://github.com/pujamaharana029-cpu',
  githubHandle: 'github.com/pujamaharana029-cpu',
  githubIsPlaceholder: false,
  linkedin: 'https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME',
  linkedinHandle: 'linkedin.com/in/YOUR_LINKEDIN_USERNAME',
  linkedinIsPlaceholder: true,
};

export const ABOUT = {
  summary:
    'Currently pursuing a B.Tech in Computer Science and Engineering at Roland Institute of Technology, Odisha (Class of 2028), I enjoy turning ideas into clean, responsive, and intuitive web experiences.',
  paragraphs: [
    'My core focus lies at the intersection of frontend engineering and UI/UX design — translating user needs into well-structured interfaces, interactive prototypes, and maintainable code. I care deeply about clarity, visual hierarchy, and responsiveness across every screen size.',
    'Beyond the browser, I am actively strengthening my foundations in programming, databases, and software development workflows, while exploring how Artificial Intelligence can power smarter, more helpful products.',
    'My goal is to contribute to real-world engineering teams through internships and software/AI engineering opportunities where I can keep learning, solve meaningful problems, and build products people enjoy using.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech in CSE' },
    { label: 'Institution', value: 'Roland Institute of Technology' },
    { label: 'Current Year', value: '3rd Year · 5th Sem' },
    { label: 'CGPA', value: '8.6 / 10' },
    { label: 'Location', value: 'Rayagada, Odisha' },
    { label: 'Focus Areas', value: 'Frontend · UI/UX · AI' },
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core logic, problem solving, and foundational CS',
    icon: 'Code2',
    accent: 'violet',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Responsive layouts and interactive browser apps',
    icon: 'Globe',
    accent: 'blue',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured storage and relational queries',
    icon: 'Database',
    accent: 'lavender',
    items: ['MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    subtitle: 'Version control, collaboration, and development',
    icon: 'Wrench',
    accent: 'blue',
    items: ['Git', 'GitHub', 'Visual Studio Code'],
  },
];

export const PROJECTS = [
  {
    id: 'student-task-manager',
    number: '01',
    title: 'Student Task Manager',
    category: 'Web Application',
    shortDescription:
      'A responsive task-management web application built to help students organize assignments, track completion progress, and persist tasks locally.',
    fullDescription:
      'Student Task Manager is a client-side web application designed around clean usability and everyday student workflows. It supports full task lifecycle management with instant visual feedback, filtering, and persistent storage using the browser Local Storage API.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
    features: [
      'Task creation, editing, and deletion',
      'Task completion tracking',
      'Search and filtering controls',
      'Task counters and progress visualization',
      'Built-in dark mode support',
      'Persistent task data via Local Storage',
    ],
    // Replace with '/projects/task-manager.png' after adding your real screenshot to /public/projects/
    image: null,
    placeholderType: 'task-manager',
    // TODO: Replace with your actual repository URL
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/student-task-manager',
    githubIsPlaceholder: true,
    liveUrl: null,
    liveLabel: 'Live Demo',
    status: 'Completed',
  },
  {
    id: 'grocery-store-ui',
    number: '02',
    title: 'UI/UX Design Portfolio – Grocery Store App',
    category: 'UI/UX Case Study & Prototype',
    shortDescription:
      'A desktop grocery ordering interface designed end-to-end — from wireframes to high-fidelity UI screens and an interactive shopping prototype in Figma.',
    fullDescription:
      'This UI/UX project explores a streamlined desktop grocery shopping experience. Starting from foundational wireframes, the flow guides users smoothly through product discovery, browsing categories, evaluating product details, completing checkout and payment, and receiving order confirmation.',
    technologies: ['Figma', 'Wireframing', 'UI Design', 'Prototyping'],
    features: [
      'Desktop grocery ordering interface',
      'Product discovery and category navigation',
      'Detailed product view screens',
      'Checkout and payment flow screens',
      'Order confirmation screen',
      'Wireframes, high-fidelity UI, and interactive shopping prototype',
    ],
    // Replace with '/projects/grocery-app.png' after adding your real Figma export to /public/projects/
    image: null,
    placeholderType: 'grocery-app',
    // TODO: Replace with your actual GitHub / Figma prototype link
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/grocery-store-ui-ux',
    githubIsPlaceholder: true,
    liveUrl: null,
    liveLabel: 'Figma Prototype',
    status: 'Design Prototype',
  },
];

export const EDUCATION = [
  {
    period: '2024 – 2028',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Roland Institute of Technology, Odisha',
    score: 'CGPA: 8.6 / 10',
    status: '3rd Year · 5th Semester',
    description:
      'Building strong fundamentals in programming, data structures, databases, web development, and software engineering while exploring UI/UX design and Artificial Intelligence.',
    current: true,
  },
  {
    period: 'Higher Secondary',
    title: 'Higher Secondary Education (12th)',
    institution: 'Institution Name Placeholder (from resume)',
    score: '72%',
    status: 'Completed',
    description:
      'Completed higher secondary education with a strong foundation in analytical thinking and core academics.',
    current: false,
  },
  {
    period: 'Secondary',
    title: 'Secondary Education (10th)',
    institution: 'Institution Name Placeholder (from resume)',
    score: '89%',
    status: 'Completed',
    description:
      'Completed secondary education with consistent academic performance.',
    current: false,
  },
];

export const LANGUAGES = [
  { name: 'English', script: 'En', note: 'Professional & Academic' },
  { name: 'Hindi', script: 'हि', note: 'Fluent Communication' },
  { name: 'Odia', script: 'ଓଡ଼', note: 'Native Language' },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
