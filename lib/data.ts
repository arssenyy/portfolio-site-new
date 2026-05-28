export type CardState = 'works' | 'about' | null

export const projects = [
  {
    id: 1,
    title: 'Onside',
    subtitle: 'Admin for Publishers',
    tag: 'Web',
    year: '2024',
    color1: '#4f46e5',
    color2: '#7c3aed',
    description: 'A comprehensive admin dashboard for publishing teams — editorial workflows, content pipelines, and analytics at scale.',
  },
  {
    id: 2,
    title: 'Store Concept',
    subtitle: 'iOS Rich Commerce',
    tag: 'iOS',
    year: '2024',
    color1: '#2563eb',
    color2: '#0891b2',
    description: 'An immersive mobile shopping experience with fluid product discovery and near-zero friction checkout.',
  },
  {
    id: 3,
    title: 'Framecut',
    subtitle: 'Video Editor Pro',
    tag: 'Web',
    year: '2023',
    color1: '#059669',
    color2: '#0891b2',
    description: 'Browser-based professional video editing: timeline controls, real-time preview, and an effects library for creators.',
  },
  {
    id: 4,
    title: 'HealthFlow',
    subtitle: 'Medical Dashboard',
    tag: 'B2B',
    year: '2022',
    color1: '#d97706',
    color2: '#dc2626',
    description: 'Redesigned patient onboarding and clinical workflow tooling for 200k+ users, driving a 34% task-completion improvement.',
  },
]

export const bio = [
  { text: "Hello, I'm Arseny, Product Designer with 5 YoE.", primary: true },
  { text: 'I worked on projects in SaaS, E-commerce, Healthcare and Developer Tools.', primary: false },
  { text: 'Handled the full product design cycle: from research and competitive analysis to flow design, design systems, and micro-animations.', primary: false },
  { text: 'Help businesses solve challenges and improve user experience through interviews, testing and research.', primary: false },
]

export const skills = [
  'Figma', 'UX Research', 'JTBD', 'User Stories',
  'User Flow', 'Wireframing', 'Prototyping', 'Ideation & Workshops',
  'UI Design', 'Animation', 'Design Systems', 'Usability Testing',
]

export const socials = [
  { label: 'in', href: '#', bg: '#0a66c2' },
  { label: 'dr', href: '#', bg: '#ea4c89' },
  { label: 'gh', href: '#', bg: '#161b22' },
  { label: 'cv', href: '#', bg: '#1a1a1a' },
]
