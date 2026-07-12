export const profile = {
  name: 'Manoj Khanal',
  initials: 'MK',
  role: 'Full Stack MERN Developer',
  location: 'Nepal',
  experience: '2+ Years',
  email: 'hello@manojkhanal.dev',
  github: 'https://github.com/manojkhanal',
  linkedin: 'https://linkedin.com/in/manojkhanal',
  resumeUrl: '/resume/Manoj-Khanal-Resume.pdf',
  tagline: 'Building Digital Experiences That People Love.',
  bio: "I'm a full stack developer who cares more about how software feels than how it looks in a demo. Two years in, I've learned that the hard part was never the framework — it's the architecture decisions that hold up six months later.",
};

export const stats = [
  { label: 'Years Building', value: '2+' },
  { label: 'Products Shipped', value: '12' },
  { label: 'APIs Designed', value: '20+' },
  { label: 'Avg. Lighthouse', value: '96' },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  { name: 'React', category: 'Frontend', description: 'Component architecture, hooks, performance tuning' },
  { name: 'JavaScript', category: 'Language', description: 'ES2023+, async patterns, clean logic' },
  { name: 'Node.js', category: 'Backend', description: 'REST APIs, middleware, auth systems' },
  { name: 'Express', category: 'Backend', description: 'Route design, error handling, scaling' },
  { name: 'MongoDB', category: 'Database', description: 'Schema design, aggregation, indexing' },
  { name: 'Tailwind CSS', category: 'Styling', description: 'Design systems, responsive layouts' },
  { name: 'Framer Motion', category: 'Motion', description: 'Scroll reveals, gestures, transitions' },
  { name: 'Git & GitHub', category: 'Tooling', description: 'Branching strategy, code review' },
  { name: 'Docker', category: 'DevOps', description: 'Containerized dev & deploy environments' },
  { name: 'Cloudflare', category: 'Deployment', description: 'Edge hosting, DNS, performance' },
  { name: 'REST APIs', category: 'Architecture', description: 'Versioning, docs, rate limiting' },
  { name: 'JWT & Auth', category: 'Security', description: 'Session handling, role-based access' },
];

export const projects = [
  {
    id: 'proj-01',
    name: 'Orbit — Team Workspace',
    summary:
      'A real-time project management tool with Kanban boards, live cursors, and threaded comments — built to feel as fast as a native app.',
    features: [
      'Real-time sync via WebSockets across boards',
      'Optimistic UI with conflict-free updates',
      'Role-based workspace permissions',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind'],
    github: 'https://github.com/manojkhanal/orbit',
    demo: 'https://orbit-demo.vercel.app',
    year: '2026',
  },
  {
    id: 'proj-02',
    name: 'Ledgerly — Finance Dashboard',
    summary:
      'A personal finance tracker with automated categorization, monthly insights, and exportable reports for freelancers.',
    features: [
      'Automated transaction categorization engine',
      'Interactive spending analytics',
      'PDF report generation on the backend',
    ],
    stack: ['React', 'Express', 'MongoDB', 'Chart.js', 'JWT'],
    github: 'https://github.com/manojkhanal/ledgerly',
    demo: 'https://ledgerly-demo.vercel.app',
    year: '2025',
  },
  {
    id: 'proj-03',
    name: 'Nimbus — Headless CMS',
    summary:
      'A lightweight content API for small teams, with a clean editor UI and instant webhook-based publishing.',
    features: [
      'Custom content-modeling schema builder',
      'Webhook-driven publish pipeline',
      'Granular API key scoping',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'REST API', 'Docker'],
    github: 'https://github.com/manojkhanal/nimbus',
    demo: 'https://nimbus-demo.vercel.app',
    year: '2025',
  },
  {
    id: 'proj-04',
    name: 'Signal — Status Page',
    summary:
      'An uptime and incident-communication tool for small engineering teams, with public status pages and Slack alerts.',
    features: [
      'Cron-based uptime monitoring service',
      'Public status page with incident history',
      'Slack & email alerting pipeline',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Cloudflare'],
    github: 'https://github.com/manojkhanal/signal',
    demo: 'https://signal-demo.vercel.app',
    year: '2024',
  },
];

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Freelance / Contract',
    period: '2025 — Present',
    description:
      'Building production web applications for small startups — from database schema to deployed frontend, working directly with founders on scope and architecture.',
    highlights: ['Shipped 6 client products end to end', 'Set up CI/CD pipelines on Cloudflare'],
  },
  {
    role: 'Backend Developer',
    company: 'Early-Stage SaaS Startup',
    period: '2024 — 2025',
    description:
      'Owned the API layer for a B2B SaaS product — designed the data model, built authentication, and optimized query performance as the user base grew.',
    highlights: ['Reduced average API response time by 40%', 'Designed the role-based permission system'],
  },
  {
    role: 'Junior Web Developer',
    company: 'Digital Agency',
    period: '2023 — 2024',
    description:
      'Started my career building marketing sites and internal tools, learning how real teams ship software under deadlines.',
    highlights: ['Delivered 15+ client websites', 'Introduced component reuse across projects'],
  },
];

export const services = [
  { name: 'Responsive Websites', description: 'Marketing sites and landing pages that work on every screen.' },
  { name: 'Full Stack Applications', description: 'End-to-end products — frontend, backend, and database.' },
  { name: 'REST API Design', description: 'Clean, versioned, well-documented APIs built to scale.' },
  { name: 'Node.js Backend', description: 'Reliable server architecture with proper error handling.' },
  { name: 'MongoDB Database', description: 'Schema design and query optimization for growing data.' },
  { name: 'React Development', description: 'Component-driven frontends with clean state management.' },
  { name: 'Deployment', description: 'Getting your app live — CI/CD, environments, monitoring.' },
  { name: 'Performance Optimization', description: 'Faster load times, leaner bundles, better Lighthouse scores.' },
];
