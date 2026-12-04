import { JourneyMilestone } from '@/types/portfolio';

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'manit-start',
    period: '2023',
    title: 'Started B.Tech at MANIT Bhopal',
    subtitle: 'Electronics & Communication Engineering',
    category: 'Education',
    description:
      'Enrolled in the B.Tech ECE program (2023–2027) at Maulana Azad National Institute of Technology, Bhopal, while beginning to explore software engineering and technical communities.',
    highlights: [
      'Built strong foundations in C/C++, Data Structures & Algorithms, and core CS subjects.',
      'Started actively participating in campus technical initiatives and collaborative engineering builds.',
    ],
  },
  {
    id: 'vision-leadership',
    period: '2023 – Present',
    title: 'Head of Promotions & Public Affairs',
    subtitle: 'Vision — Technical Club of MANIT, Bhopal',
    category: 'Leadership',
    isCurrent: true,
    description:
      'Leading outreach, industry partnerships, and corporate relations for MANIT Bhopal’s technical club.',
    highlights: [
      'Secured ₹20,000+ in funding for technical events through outreach and sponsor relationships.',
      'Expanded partnerships by 50% and led negotiations with 10+ industry leaders.',
    ],
  },
  {
    id: 'breakthrough-2026',
    period: '2026',
    title: 'GenAI Internship, National Finalist & ML Shortlist',
    subtitle: 'Innovgeist • CDAC SUVIDHA • Amazon MLSS 2026',
    category: 'Experience',
    description:
      'Shipped production-grade Generative AI and full-stack systems while earning national recognition in competitive hackathons and ML selections.',
    highlights: [
      'Completed GenAI Internship at Innovgeist (Apr–Jun 2026), building FastAPI & RAG services for 400+ students.',
      'Named National Top 10 Finalist at CDAC SUVIDHA Hackathon 2026 among 100+ competing teams.',
      'Shortlisted for Amazon ML Summer School 2026 among the top 3,000 out of 1.3 lakh+ participants.',
      'Built PlaceMate AI and Suvidha combining full-stack engineering with hybrid SQL + RAG architectures.',
    ],
  },
  {
    id: 'graduation-2027',
    period: '2027',
    title: 'Expected B.Tech Graduation',
    subtitle: 'MANIT Bhopal • CGPA 8.68',
    category: 'Education',
    description:
      'Completing undergraduate studies in Electronics and Communication Engineering while pursuing impactful Software Engineering, Full-Stack, and GenAI opportunities.',
    highlights: [
      'Maintaining an 8.68 CGPA alongside 1,050+ combined algorithmic problems solved across LeetCode and Codeforces.',
    ],
  },
];
