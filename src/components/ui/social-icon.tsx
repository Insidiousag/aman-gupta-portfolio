import { Code2, Mail, Phone, Terminal } from 'lucide-react';
import { SocialLink } from '@/types/portfolio';

export function SocialIcon({
  platform,
  className = 'h-4 w-4',
}: {
  platform: SocialLink['platform'];
  className?: string;
}) {
  switch (platform) {
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM2.75 9.75h4.46V21H2.75V9.75Zm7.25 0h4.28v1.54h.06c.6-1.13 2.05-2.32 4.22-2.32 4.51 0 5.34 2.97 5.34 6.83V21h-4.46v-4.61c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.77 1.2-1.77 2.43V21H10V9.75Z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M14.5 4.5 7 12l7.5 7.5" />
          <path d="M11 12h8" />
          <path d="m17 7-3.5-3.5" />
        </svg>
      );
    case 'codeforces':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="10" width="4.5" height="10" rx="1" />
          <rect x="9.75" y="4" width="4.5" height="16" rx="1" />
          <rect x="16.5" y="8" width="4.5" height="12" rx="1" />
        </svg>
      );
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    case 'phone':
      return <Phone className={className} aria-hidden="true" />;
    default:
      return <Terminal className={className} aria-hidden="true" />;
  }
}

export function PlatformMark({ platform, className }: { platform: string; className?: string }) {
  const normalized = platform.toLowerCase();
  if (normalized.includes('leetcode')) {
    return <SocialIcon platform="leetcode" className={className} />;
  }
  if (normalized.includes('codeforces')) {
    return <SocialIcon platform="codeforces" className={className} />;
  }
  return <Code2 className={className} aria-hidden="true" />;
}
