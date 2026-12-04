export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  platform: 'github' | 'linkedin' | 'leetcode' | 'codeforces' | 'email' | 'phone';
}

export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
  accent: 'blue' | 'cyan' | 'violet';
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  category: 'Education' | 'Leadership' | 'Experience' | 'Recognition';
  description: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  summary: string;
  techStack: string[];
  contributions: {
    title: string;
    detail: string;
    metric?: string;
  }[];
  architectureSteps: {
    stage: string;
    label: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  badge?: string;
  description: string;
  problemSolved: string;
  techStack: string[];
  contributions: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  previewType: 'screenshot' | 'architecture';
  screenshotSrc?: string;
  screenshotAlt?: string;
  accent: 'blue' | 'violet';
}

export interface CodingProfile {
  id: string;
  platform: string;
  handle: string;
  rankTitle: string;
  maxRating: number;
  problemsSolved: string;
  highlights: string[];
  profileUrl: string;
  accent: 'amber' | 'cyan' | 'blue' | 'violet';
  ratingNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  highlight: string;
  details: string[];
  accent: 'blue' | 'cyan' | 'violet' | 'amber';
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  location: string;
  summary: string;
  metrics: {
    value: string;
    label: string;
  }[];
  contributions: string[];
}
