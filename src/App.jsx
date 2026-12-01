import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import {
  useActiveSection,
  usePrefersReducedMotion,
} from './hooks/useScrollAnimation';
import StarfieldBackground from './components/StarfieldBackground';
import Keyboard3D from './components/Keyboard3D';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';

function PortfolioPage() {
  const lenisRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [theme, setTheme] = useState('dark');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeKey, setActiveKey] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const sectionIds = useMemo(
    () => ['home', 'tech-stack', 'experience', 'projects', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  // Apply data-theme attribute on documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Normalized scroll progress [0..1] driving the persistent 3D keyboard choreography
  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Lenis smooth scroll
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const handleNavigate = useCallback((href) => {
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Make the 3D keyboard interactive during Hero and Tech Stack sections
  const isKeyboardInteractive =
    activeSection === 'home' || activeSection === 'tech-stack';

  return (
    <div className="relative min-h-screen">
      <StarfieldBackground theme={theme} />
      <Keyboard3D
        scrollProgress={scrollProgress}
        activeKey={activeKey}
        onKeyHover={setActiveKey}
        onKeySelect={setActiveKey}
        interactive={isKeyboardInteractive}
      />
      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />
        <TechStack activeKey={activeKey} onSelectKey={setActiveKey} />
        <Experience />
        <Projects />
        <ContactFooter
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
