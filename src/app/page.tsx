import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { ImpactStatsSection } from '@/components/sections/impact-stats-section';
import { AboutSection } from '@/components/sections/about-section';
import { JourneySection } from '@/components/sections/journey-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { ExperienceSection } from '@/components/sections/experience-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { CompetitiveProgrammingSection } from '@/components/sections/competitive-programming-section';
import { AchievementsSection } from '@/components/sections/achievements-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#05070d]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-architectural-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,58,138,0.14),transparent_55%)]"
      />

      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ImpactStatsSection />
        <AboutSection />
        <JourneySection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CompetitiveProgrammingSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
