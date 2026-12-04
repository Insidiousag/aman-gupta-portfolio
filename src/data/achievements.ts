import { AchievementItem, LeadershipItem } from '@/types/portfolio';

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'leetcode-knight',
    title: 'LeetCode Knight',
    issuer: 'LeetCode',
    year: 'Verified Milestone',
    highlight: 'Max Rating 1875 • Top 5% Worldwide',
    details: [
      'Achieved Knight badge with a maximum contest rating of 1875.',
      'Solved 800+ algorithmic problems across trees, graphs, DP, and system-oriented data structures.',
      'Ranked among the top 5.00% of rated users worldwide.',
    ],
    accent: 'amber',
  },
  {
    id: 'codeforces-pupil',
    title: 'Codeforces Pupil',
    issuer: 'Codeforces',
    year: 'Verified Milestone',
    highlight: 'Max Rating 1282 • Round 1103 Rank 1575',
    details: [
      'Reached Pupil rank with a maximum rating of 1282.',
      'Solved 250+ competitive programming problems across timed contests and practice.',
      'Achieved 1575th Rank in Codeforces Round 1103.',
    ],
    accent: 'cyan',
  },
  {
    id: 'amazon-mlss-2026',
    title: 'Amazon ML Summer School 2026',
    issuer: 'Amazon',
    year: '2026',
    highlight: 'Top 3,000 out of 1.3 Lakh+ Participants',
    details: [
      'Shortlisted for Amazon Machine Learning Summer School 2026.',
      'Selected among the top 3,000 candidates from over 1.3 lakh+ applicants nationwide.',
    ],
    accent: 'violet',
  },
  {
    id: 'cdac-suvidha-2026',
    title: 'CDAC SUVIDHA Hackathon 2026',
    issuer: 'CDAC',
    year: '2026',
    highlight: 'National Top 10 Finalist • 100+ Teams',
    details: [
      'Recognized as a National Top 10 Finalist competing against 100+ teams across India.',
      'Delivered Suvidha — a security-hardened, multilingual Smart City Civic Service Kiosk.',
    ],
    accent: 'blue',
  },
];

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    id: 'vision-manit',
    role: 'Head of Promotions & Public Affairs',
    organization: 'Vision — Technical Club of MANIT, Bhopal',
    duration: '2023 – Present',
    location: 'Bhopal, India',
    summary:
      'Spearheading corporate outreach, strategic sponsorships, and external partnerships to expand technical events and student engineering resources at MANIT Bhopal.',
    metrics: [
      { value: '₹20,000+', label: 'Event Funding Secured' },
      { value: '+50%', label: 'Partnership Growth' },
      { value: '10+', label: 'Industry Leaders Engaged' },
    ],
    contributions: [
      'Secured INR 20,000+ in funding for technical events through structured outreach and corporate relationship-building.',
      'Expanded external partnerships by 50% across technical workshops and club initiatives.',
      'Led direct negotiations with 10+ industry leaders to scale event resources, mentorship, and sponsorships.',
    ],
  },
];
