// ─── Single source of truth for all portfolio content ───────────────────────

export const personal = {
  name: 'Fenil Suhagiya',
  initials: 'FS',
  role: 'Frontend Developer',
  location: 'Surat, Gujarat, India',
  status: 'Open to Internship & Entry-Level roles',
  email: 'fenilsuhagiya74@gmail.com',
  github: 'https://github.com/fenil124',
  linkedin: 'https://linkedin.com/in/fenil-suhagiya',
  resumeLink: '../Fenil_Resume.pdf ', // swap with actual PDF URL
  bio: "I'm a passionate frontend developer who enjoys building modern, responsive and user-friendly web applications using React. I love translating creative ideas into clean, performant interfaces that provide an exceptional user experience.",
  bioShort: "Passionate frontend developer who enjoys building modern, responsive and user-friendly web applications using React.",
}

export const navLinks = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

export const typingRoles = [
  'Frontend Developer',
  2000,
  'React Developer',
  2000,
  'JavaScript Developer',
  2000,
]

export const skills = {
  frontend: [
    { name: 'HTML5',      level: 90, color: '#E44D26', icon: 'https://cdn.simpleicons.org/html5/E44D26',        desc: 'Semantic, accessible markup' },
    { name: 'CSS3',       level: 88, color: '#264DE4', icon: 'https://cdn.simpleicons.org/css3/264DE4',         desc: 'Layouts, Flexbox & animations' },
    { name: 'JavaScript', level: 82, color: '#F7DF1E', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E',   desc: 'ES6+, DOM, async/await' },
    { name: 'React',      level: 85, color: '#61DAFB', icon: 'https://cdn.simpleicons.org/react/61DAFB',        desc: 'Components, hooks, state' },
    { name: 'Vite',       level: 80, color: '#646CFF', icon: 'https://cdn.simpleicons.org/vite/646CFF',         desc: 'Fast build tooling' },
    { name: 'Tailwind CSS', level: 87, color: '#38BDF8', icon: 'https://cdn.simpleicons.org/tailwindcss/38BDF8', desc: 'Utility-first styling' },
    { name: 'Bootstrap',  level: 78, color: '#7952B3', icon: 'https://cdn.simpleicons.org/bootstrap/7952B3',    desc: 'Component framework' },
  ],
  tools: [
    { name: 'Git',     color: '#F05032', icon: 'https://cdn.simpleicons.org/git/F05032',       desc: 'Version control' },
    { name: 'GitHub',  color: '#e6e6e6', icon: 'https://cdn.simpleicons.org/github/e6e6e6',    desc: 'Repository hosting' },
    { name: 'VS Code', color: '#007ACC', icon: 'https://cdn.simpleicons.org/visualstudiocode/007ACC', desc: 'Code editor' },
  ],
}

export const marqueeItems = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Tailwind CSS',
  'Bootstrap', 'Git', 'GitHub', 'VS Code', 'Responsive Design', 'ES6+',
]

export const projects = [
  {
    id: '01',
    name: 'JobSeek',
    tagline: 'Online Job Portal',
    desc: 'A modern online job portal where users can search and apply for jobs with a clean and responsive interface. Built with a focus on usability and performance.',
    features: ['Responsive multi-page layout', 'Search & filter functionality', 'Form validation', 'Modern UI design'],
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    accent: '#38BDF8',
    icon: 'https://img.icons8.com/fluency/96/briefcase.png',
    github: 'https://github.com/fenil124/Jobseek',
    demo: '#',
    gradient: 'from-sky-500/20 via-transparent to-transparent',
  },
  {
    id: '02',
    name: 'K2F Secure Bank',
    tagline: 'Banking Web Application',
    desc: 'A responsive banking application UI featuring a modern banking dashboard, authentication pages, account management interface, and a secure, polished user experience.',
    features: ['Banking dashboard UI', 'Authentication pages', 'Account management', 'Dark responsive design'],
    tech: ['React', 'Vite', 'Bootstrap', 'JavaScript'],
    accent: '#8B5CF6',
    icon: 'https://img.icons8.com/fluency/96/bank-building.png',
    github: 'https://github.com/fenil124/K2F-bank',
    demo: '#',
    gradient: 'from-violet-500/20 via-transparent to-transparent',
  },
]

export const experience = [
  {
    id: 1,
    title: 'Fresher — Ready to Begin',
    subtitle: 'Starting Strong',
    desc: 'Fresh graduate with strong fundamentals in frontend development, eagerly preparing to contribute to real-world projects and grow professionally.',
    icon: '🎓',
    accent: '#38BDF8',
    tags: ['React', 'JavaScript', 'HTML/CSS'],
  },
  {
    id: 2,
    title: 'Open to Internship',
    subtitle: 'Learning by Doing',
    desc: 'Actively seeking internship opportunities to apply classroom knowledge to real-world challenges, collaborate with teams, and accelerate my learning curve.',
    icon: '🚀',
    accent: '#8B5CF6',
    tags: ['6–12 months', 'Frontend', 'React'],
  },
  {
    id: 3,
    title: 'Open to Entry-Level Roles',
    subtitle: 'Full-Time Ready',
    desc: 'Prepared to take on junior frontend developer positions, contribute meaningful code, and grow into a senior role over time.',
    icon: '💼',
    accent: '#06b6d4',
    tags: ['Junior Dev', 'Full-Time', 'Remote/Hybrid'],
  },
  {
    id: 4,
    title: 'Continuous Learning',
    subtitle: 'Always Improving',
    desc: 'Dedicated to staying current with the React ecosystem, modern JavaScript patterns, and web performance best practices through daily practice and building projects.',
    icon: '📚',
    accent: '#10b981',
    tags: ['React Ecosystem', 'Modern JS', 'Web Performance'],
  },
]

export const stats = [
  { value: '2+', label: 'Projects Built' },
  { value: '7+', label: 'Technologies' },
  { value: '100%', label: 'Open to Work' },
]
