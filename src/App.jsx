import { useCallback, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useActiveSection } from './hooks/useScrollAnimation';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Process from './components/Process';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function PortfolioPage() {
  const sectionIds = useMemo(
    () => ['home', 'about', 'services', 'projects', 'experience', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const handleNavigate = useCallback((href) => {
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#171717]">
      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Process />
        <Experience />
        <Education />
        <Achievements />
        <Testimonials />
        <Contact onNavigate={handleNavigate} />
      </main>

      <Footer onNavigate={handleNavigate} />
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
