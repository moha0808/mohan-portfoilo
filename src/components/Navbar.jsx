import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Moon, Sun, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import portraitImage from '../assets/images/mohanasundar-portrait.jpg';
import { navLinks, personalInfo, socialLinks } from '../data/portfolioData';

/**
 * Minimal nocturnal top navigation matching the reference recording:
 * Brand left; Theme toggle, GitHub link, and Menu drawer trigger right.
 */
export default function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenResume,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const githubUrl =
    socialLinks.find((s) => s.id === 'github')?.url || 'https://github.com/moha0808';

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLink = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 lg:px-12 py-4 sm:py-5">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between"
        >
          {/* Left Brand Mark */}
          <a
            href="#home"
            onClick={(e) => handleLink(e, '#home')}
            className="font-heading text-sm sm:text-base font-bold tracking-tight transition-opacity hover:opacity-80"
          >
            {personalInfo.brandShort}
          </a>

          {/* Right Controls: Theme, GitHub Badge, Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-lg transition-transform hover:scale-105 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-slate-200" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </button>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Mohanasundar S on GitHub"
              className="glass-panel hidden sm:inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-transform hover:scale-[1.03]"
            >
              <FaGithub className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="portfolio-menu-drawer"
              aria-label="Open navigation menu"
              className="glass-panel inline-flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors hover:border-sky-400/50 cursor-pointer"
            >
              <span>Menu</span>
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-[1.5px] w-4 bg-current" />
                <span className="block h-[1.5px] w-4 bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Nocturnal Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="portfolio-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] bg-[#07090F]/95 backdrop-blur-xl text-white flex flex-col justify-between px-6 sm:px-12 py-8 overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-6xl flex items-center justify-between">
              <span className="font-heading text-base font-bold">
                {personalInfo.brandShort}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white hover:border-white/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 my-10 items-center">
              <ul className="lg:col-span-7 space-y-2">
                {navLinks.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLink(e, item.href)}
                        className={`group flex items-center justify-between border-b border-white/10 py-4 font-heading text-3xl sm:text-4xl font-bold transition-colors ${
                          isActive
                            ? 'text-sky-400'
                            : 'text-white hover:text-sky-400'
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs text-slate-500">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight className="w-6 h-6 opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Profile & Resume Summary Card inside Drawer */}
              <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-white/[0.04] p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={portraitImage}
                    alt="Portrait of Mohanasundar S"
                    className="h-16 w-16 rounded-xl object-cover object-top border border-white/20"
                  />
                  <div>
                    <p className="font-heading text-lg font-bold text-white">
                      {personalInfo.fullName}
                    </p>
                    <p className="text-xs text-slate-400">{personalInfo.role}</p>
                    <p className="text-[11px] text-sky-400 mt-0.5">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {personalInfo.aboutSummary}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenResume?.();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#07090F] hover:bg-slate-200 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </button>
                  <a
                    href={personalInfo.emailHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-white/50"
                  >
                    <span>{personalInfo.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span>{personalInfo.tagline}</span>
              <div className="flex items-center gap-4">
                {socialLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
