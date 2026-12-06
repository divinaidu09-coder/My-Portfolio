import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { NeuralCanvas } from './components/NeuralCanvas';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StrengthsSection } from './components/StrengthsSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080810] text-white">
      <NeuralCanvas />
      <CursorGlow />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute left-[-12%] top-[30%] h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(124, 58, 237, 0.38) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute right-[-10%] top-[65%] h-[460px] w-[460px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(34, 211, 238, 0.2) 45%, transparent 70%)',
          }}
        />
      </div>

      <Navbar activeSection={activeSection} />

      <main className="relative z-20">
        <HeroSection />
        <AboutSection />
        <SkillsSection
          selectedTech={selectedTech}
          onSelectTech={setSelectedTech}
        />
        <ProjectsSection
          selectedTech={selectedTech}
          onSelectTech={setSelectedTech}
        />
        <EducationSection />
        <CertificationsSection />
        <StrengthsSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
