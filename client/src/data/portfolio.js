// ════════════════════════════════════════════════════════════════════
//  EDIT YOUR PORTFOLIO HERE  —  this one file controls all the text.
//  After saving, the site updates automatically (if `npm run dev` is running).
//   • Profile picture → replace  client/public/images/sat.webp  (keep the name)
//   • Resume PDF      → replace  client/public/resume.pdf
//  Full guide: see  EDIT-YOUR-PORTFOLIO.md  in the project root.
// ════════════════════════════════════════════════════════════════════

// ── 1. BASIC INFO ────────────────────────────────────────────────────
export const profile = {
  name: 'Satyam Aggarwal',
  title: 'Software Developer',
  roles: ['Software Developer', 'Full-Stack (MERN) Developer', 'MCA Student', 'Problem Solver'],
  tagline:
    'I build full-stack applications with React, Java and Node.js. I’m pursuing an MCA at G.L. Bajaj in Greater Noida.',
  location: 'Greater Noida, India',
  email: 'satyam.aggarwal1t2@gmail.com',
  phone: '+91 7817991391',
  resumeUrl: '/resume.pdf',
  avatar: '/images/sat.webp',
}

// ── 2. SOCIAL LINKS ──  icon: 'github' | 'linkedin' | 'mail'
export const socials = [
  { label: 'GitHub', url: 'https://github.com/Satyam123324', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/satyam-web222', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:satyam.aggarwal1t2@gmail.com', icon: 'mail' },
]

// ── 3. ABOUT ──  each string is one paragraph
export const about = [
  'I started building web applications during my BCA at Silver Bells Institute. Today I work across the stack, from designing a booking flow to writing APIs and modelling data in SQL.',
  'At Infosys Springboard, I worked on a platform that helps teams identify gaps in employee skills. My personal projects explore online marketplaces, photography bookings and AI-assisted research.',
]

export const stats = [
  { value: '2', label: 'Internships\ncompleted' },
  { value: '6', label: 'Selected\nprojects' },
  { value: '7.98', label: 'MCA CGPA\n(Sem 1 & 2)' },
]

// ── 4. SKILLS ──  level 0–100; icon path or null for a letter badge
export const skills = [
  { name: 'Java', level: 82, icon: null, group: 'Languages' },
  { name: 'C', level: 72, icon: '/images/c.png', group: 'Languages' },
  { name: 'JavaScript', level: 82, icon: '/images/js.png', group: 'Languages' },
  { name: 'React.js', level: 80, icon: null, group: 'Frontend' },
  { name: 'HTML5', level: 90, icon: '/images/html.png', group: 'Frontend' },
  { name: 'CSS3', level: 85, icon: '/images/css.png', group: 'Frontend' },
  { name: 'Node.js', level: 75, icon: null, group: 'Backend' },
  { name: 'Express', level: 72, icon: null, group: 'Backend' },
  { name: 'MySQL', level: 78, icon: null, group: 'Database' },
  { name: 'MongoDB', level: 70, icon: null, group: 'Database' },
  { name: 'DSA / OOP / DBMS', level: 74, icon: '/images/dsa.png', group: 'Core CS' },
  { name: 'Git & GitHub', level: 80, icon: null, group: 'Tools' },
]

export const softSkills = ['Leadership', 'Team Collaboration', 'Time Management', 'Analytical & Logical Thinking']

// ── 5. EDUCATION ──
export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    period: '2025 — 2027',
    status: 'Pursuing',
    institution: 'G.L. Bajaj Institute of Technology & Management, Greater Noida',
    score: 'CGPA 7.98 (Sem 1: 7.74 · Sem 2: 8.22)',
    detail: 'Focusing on full-stack development, data structures, and software engineering fundamentals.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2020 — 2025',
    status: 'Completed',
    institution: 'Silver Bells Institute for Higher Education, Shamli',
    score: '70.83%',
    detail: 'Built a strong foundation in programming, web development, databases, and core computer science.',
  },
]

// ── 6. EXPERIENCE (internships) ──
export const experience = [
  {
    role: 'Virtual Intern — Springboard 7.0',
    company: 'Infosys Springboard',
    period: 'Jun 2026 — Aug 2026',
    current: false,
    points: [
      'Selected for the 8-week industry-oriented internship focused on real-world software development.',
      'Developed the Organizational Knowledge Gap Intelligence Platform to identify and bridge team knowledge gaps.',
      'Built intelligent modules to map employee skills, detect missing competencies, and recommend targeted learning.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Unified Mentor',
    period: 'Jul 2024 — Aug 2024',
    current: false,
    points: [
      'Developed a Personal Portfolio Website to showcase profile, skills, projects, and contact details.',
      'Built a Gym Management System with member registration, attendance tracking, and subscription management.',
    ],
  },
]

// ── 7. CERTIFICATIONS ──
export const certifications = [
  { title: 'Building LLM Applications with Prompt Engineering', issuer: 'NVIDIA · Jul 2026', icon: '🧠' },
  { title: 'Java Foundation', issuer: 'Infosys Springboard', icon: '☕' },
  { title: 'Be10x AI Workshop', issuer: 'Hands-on with AI tools', icon: '🤖' },
]

// ── 8. PROJECTS ──  featured:true makes a card wider; use '#' for missing links
export const projects = [
  {
    symbol: 'gift',
    title: 'GiftSoul — Emotion-Based Gifting Marketplace',
    description:
      'A full-stack gifting marketplace connecting gift creators with buyers, with an AI-powered gift finder, pool-funded group gifting, reviews, and Razorpay payments. Built with Next.js + Supabase and a 3D animated gift-box hero. Live and deployed.',
    tags: ['Next.js', 'Supabase', 'AI (Groq)', 'Razorpay'],
    github: 'https://github.com/Satyam123324/GiftSoul-Emotion-based-gifting-',
    demo: 'https://gift-soul-emotion-based-gifting-fw6.vercel.app/',
    featured: true,
  },
  {
    symbol: 'camera',
    title: 'PhotoConnect — Photography Booking Platform',
    description:
      'MERN-stack platform to discover and book photographers, with JWT authentication, Cloudinary photo uploads, portfolios, and a booking dashboard. Crafted an “Editorial Noir” UI with 3D scroll and lens-zoom animations.',
    tags: ['React', 'Node.js', 'MongoDB', 'JWT', 'Cloudinary'],
    github: 'https://github.com/Satyam123324/Photography-website',
    featured: true,
  },
  {
    symbol: 'network',
    title: 'Knowledge Gap Intelligence Platform',
    description:
      'A full-stack platform (Infosys Springboard) that maps employee skills, detects missing competencies across teams, and recommends targeted learning. Spring Boot + React with JWT and Google/GitHub OAuth login, containerised with Docker.',
    tags: ['React', 'Spring Boot', 'Java', 'PostgreSQL', 'OAuth', 'Docker'],
    github: 'https://github.com/Satyam123324/Infosys-Virtual-Internship-7.0-Organizational-Knowledge-Gap-Intelligence-Platform-',
    featured: false,
  },
  {
    symbol: 'chart',
    title: 'InvestAI Analyst',
    description: 'An AI agent that breaks investment research into a sequence of analysis steps using IBM watsonx.',
    tags: ['AI', 'IBM watsonx'],
    github: 'https://github.com/Satyam123324/investai-analyst',
    featured: false,
  },
  {
    symbol: 'gym',
    title: 'Intense Gym',
    description: 'A gym website built during my internship at Unified Mentor.',
    tags: ['Web development'],
    github: 'https://github.com/Satyam123324/Gym-Management-System',
    featured: false,
  },
  {
    symbol: 'code',
    title: 'Developer Portfolio',
    description:
      'My responsive portfolio with interactive project cards, a guided chat assistant and an Express contact form backed by MongoDB.',
    tags: ['React', 'Node', 'MongoDB'],
    github: 'https://github.com/Satyam123324/Portfolio-project',
    demo: 'https://portfolio-project-one-flax.vercel.app',
    featured: false,
  },
]

