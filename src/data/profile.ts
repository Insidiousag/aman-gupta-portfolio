import { NavItem, SocialLink } from '@/types/portfolio';

export const PROFILE = {
  name: 'Aman Gupta',
  initials: 'AG',
  eyebrow: "HEY, I'M AMAN GUPTA",
  roleLine: 'Software Developer | Full-Stack Developer | Competitive Programmer | GenAI Enthusiast',
  headline: 'Building intelligent products. Solving complex problems. Turning ideas into impactful software.',
  heroIntro:
    'Final-year ECE undergraduate at MANIT Bhopal, passionate about software engineering, competitive programming, and Generative AI.',
  tagline: 'Engineering intelligent systems at the intersection of full-stack architecture, algorithms, and Generative AI.',
  email: 'aman.gupta.in02@gmail.com',
  phoneDisplay: '+91-7974144200',
  phoneHref: 'tel:+917974144200',
  emailHref: 'mailto:aman.gupta.in02@gmail.com',
  resumePath: '/resume.pdf',
  resumeDownloadName: 'Aman_Gupta_Resume.pdf',
  education: {
    degree: 'B.Tech in Electronics and Communication Engineering',
    institution: 'Maulana Azad National Institute of Technology (MANIT), Bhopal',
    duration: '2023 – 2027',
    cgpa: '8.68',
  },
  aboutParagraphs: [
    "I'm an Electronics and Communication Engineering undergraduate at MANIT Bhopal, graduating in 2027.",
    "Over the years, I've explored different areas of technology, from competitive programming and full-stack development to backend engineering and Generative AI.",
    'I enjoy turning ideas into practical applications, understanding how systems work internally, and continuously challenging myself through problem-solving.',
    "Whether it's developing AI-powered applications, contributing to real-world projects, or solving algorithmic problems, I enjoy learning by building.",
  ],
  interests: [
    'Software Development',
    'Full-Stack Development',
    'Data Structures & Algorithms',
    'Backend Engineering',
    'Generative AI',
    'Retrieval-Augmented Generation (RAG)',
    'Intelligent & Scalable Systems',
  ],
  contactHeadline: "Have an interesting idea or opportunity? Let's build something meaningful.",
  contactSubcopy:
    'Open to software engineering roles, backend & full-stack collaborations, and Generative AI product builds. Reach out directly via email, phone, or the message form below.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Insidiousag',
    href: 'https://github.com/Insidiousag',
    platform: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'aman-gupta-41b844239',
    href: 'https://www.linkedin.com/in/aman-gupta-41b844239/',
    platform: 'linkedin',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'aman_401238',
    href: 'https://leetcode.com/u/aman_401238/',
    platform: 'leetcode',
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    handle: 'Aman_g192',
    href: 'https://codeforces.com/profile/Aman_g192',
    platform: 'codeforces',
  },
];
