import aboutPhoto from '../assets/Isha.jpeg'
import heroImage from '../assets/hero.png'

export const personalInfo = {
  name: 'Isha Pal',
  email: 'isha.workin@gmail.com',
  phone: '+91-8958557301',
  linkedin: 'https://linkedin.com/in/isha-pal',
  linkedinLabel: 'linkedin.com/in/isha-pal',
  location: 'Gurugram, India',
  profileAlt: 'Professional portrait of Isha Pal',
}

export const images = {
  about: aboutPhoto,
  hero: heroImage,
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
]

export const hero = {
  badge: 'Open to new roles',
  words: ["Hi, I'm Isha —", 'I build', 'scalable', 'software.'],
  highlightWord: 'scalable',
  handHighlight: '1.5+ years',
  bio: 'building React, React Native, and Node.js products — including a mobile app now used by 300,000+ people.',
  highlightCard: {
    value: '300K+',
    label: 'users served',
  },
  rotatingRoles: [
    'React Developer',
    'React Native Engineer',
    'Full Stack Developer',
    'Software Engineer',
  ],
  ctas: [
    { label: 'See my work ✨', href: '#work', variant: 'primary' },
    { label: "Let's talk", href: '#contact', variant: 'ghost' },
  ],
}

export const about = {
  eyebrow: 'About me',
  title: 'The short version',
  sticker: 'say hi!',
  paragraphs: [
    [
      'I build ',
      { bold: 'scalable web and mobile applications' },
      ' end to end — React and React Native on the front end, Node.js and Express behind it. At ',
      { bold: 'Sourcedotcom' },
      ', I build production mobile apps — hospital ordering kiosks and HR platforms used by 300,000+ people.',
    ],
    [
      'I graduated from ',
      { bold: 'NIT Meghalaya' },
      ' with a B.Tech in Computer Science. I\'ve worked full-time at ',
      { bold: 'Sourcedotcom' },
      ' and ',
      { bold: 'Aviz Networks' },
      ', with an earlier internship at IOCL Guwahati — writing REST APIs, microservices, and shipping features in Agile teams.',
    ],
  ],
  stats: [
    { value: '1.5+', label: 'years experience' },
    { value: '300K+', label: 'app users served' },
    { value: '8.37', label: 'CGPA · NIT Meghalaya' },
  ],
}

export const work = {
  eyebrow: 'Selected work',
  title: "Things I've shipped",
  subtitle: 'A few projects pinned to the board, in no particular order.',
}

export const projects = [
  {
    tag: 'Sourcedotcom',
    title: 'Polyclinic Kiosk & HRMS',
    description:
      'Built mobile ordering and HRMS apps at Sourcedotcom — Razorpay payments, geo-fenced attendance, and JWT-secured workflows.',
    stack: ['React Native', 'TypeScript', 'Node.js'],
    link: '#',
    linkLabel: 'Case study',
  },
  {
    tag: 'Aviz Networks',
    title: 'Network automation tooling',
    description:
      'Automated 15+ ops tasks with Bash and built gRPC/BGP-BFD tooling, improving failover convergence speed by 60%.',
    stack: ['React', 'Python', 'C++'],
    link: '#',
    linkLabel: 'Case study',
  },
  {
    tag: 'Documentation',
    title: 'Architecture & project docs',
    description:
      'Authored architecture diagrams, design specs, and project-flow documentation so engineering and product teams stay aligned as systems evolve.',
    stack: ['Design Specs', 'API Docs'],
    link: '#',
    linkLabel: 'More about this',
  },
  {
    tag: 'Personal project',
    title: 'Task Manager App',
    description:
      'A responsive task manager with 3-level prioritization, LocalStorage persistence, and JSON export/import.',
    stack: ['React', 'Redux Toolkit'],
    link: '#',
    linkLabel: 'View repo',
  },
]

export const skills = {
  eyebrow: 'Toolkit',
  title: 'What I reach for',
  items: [
    'React.js',
    'React Native',
    'TypeScript',
    'Redux',
    'Node.js',
    'Express.js',
    'REST APIs',
    'gRPC',
    'PostgreSQL',
    'Docker',
    'Jest',
    'Pytest',
    'Tailwind CSS',
    'Material-UI',
    'Claude AI',
    'Cursor',
    'System Design',
  ],
}

export const experienceSection = {
  eyebrow: 'Experience',
  title: "Where I've worked",
}

export const experience = [
  {
    year: 'Jul 2025 — Present',
    role: 'Software Engineer',
    org: 'Sourcedotcom · Gurgaon, Haryana',
    summary:
      'Building React, React Native, and Node.js products — including Polyclinic Kiosk mobile apps and HRMS for enterprise clients.',
  },
  {
    year: 'Aug 2024 — Apr 2025',
    role: 'Software Engineer',
    org: 'Aviz Networks · Hyderabad, Telangana',
    summary:
      'Built automation, REST microservices, and network-protocol tooling for BGP/BFD-based distributed systems.',
  },
  {
    year: 'Jul 2023 — Aug 2023',
    role: 'Intern',
    org: 'IOCL Guwahati',
    summary:
      'Built a real-time facial recognition system with OpenCV and a Sequential CNN model, reaching 92%+ accuracy.',
  },
  {
    year: 'Dec 2020 — Jun 2024',
    role: 'B.Tech, Computer Science & Engineering',
    org: 'National Institute of Technology Meghalaya · CGPA 8.37',
    summary: null,
  },
]

export const contact = {
  eyebrow: 'Get in touch',
  title: "Let's build something worth shipping.",
  description:
    'Open to frontend, full-stack, and React Native roles — always glad to talk through architecture before writing a line of code.',
  links: [
    { icon: '@', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: '☎', label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    {
      icon: 'in',
      label: 'LinkedIn',
      value: personalInfo.linkedinLabel,
      href: personalInfo.linkedin,
      external: true,
    },
    { icon: '📍', label: 'Location', value: personalInfo.location },
  ],
}

export const footer = {
  tagline: 'made with care, in code',
}
