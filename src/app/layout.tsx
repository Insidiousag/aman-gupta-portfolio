import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import { SmoothScroll } from '@/components/animations/smooth-scroll';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aman-gupta-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aman Gupta | Software Developer | Full-Stack & GenAI',
  description:
    "Explore Aman Gupta's portfolio — software developer, competitive programmer, and Generative AI enthusiast from MANIT Bhopal.",
  keywords: [
    'Aman Gupta',
    'Software Developer',
    'Full-Stack Developer',
    'Generative AI',
    'RAG',
    'MANIT Bhopal',
    'Competitive Programmer',
    'Next.js Portfolio',
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: `${PROFILE.name} Portfolio`,
    title: 'Aman Gupta | Software Developer | Full-Stack & GenAI',
    description:
      "Explore Aman Gupta's portfolio — software developer, competitive programmer, and Generative AI enthusiast from MANIT Bhopal.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aman Gupta | Software Developer | Full-Stack & GenAI',
    description:
      "Explore Aman Gupta's portfolio — software developer, competitive programmer, and Generative AI enthusiast from MANIT Bhopal.",
  },
};

export const viewport: Viewport = {
  themeColor: '#05070d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    url: siteUrl,
    email: PROFILE.email,
    telephone: PROFILE.phoneDisplay,
    jobTitle: 'Software Developer & GenAI Enthusiast',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PROFILE.education.institution,
    },
    sameAs: SOCIAL_LINKS.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#05070d] text-slate-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:border focus:border-cyan-400 focus:bg-[#05070d] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        <MotionConfig reducedMotion="user">
          <SmoothScroll>{children}</SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
