import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import { useScrolled } from '../hooks/useScrollAnimation';

/**
 * Section 01 - Moxa-style flat editorial navigation bar with sharp rectangular CTA.
 */
export default function Navbar({ activeSection, onNavigate }) {
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F3EE]/92 backdrop-blur-md border-b border-[#171717]/15 py-3.5'
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          {/* Left Starburst + Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group inline-flex items-center gap-2 font-heading text-base sm:text-lg font-bold tracking-tight text-[#171717]"
          >
            <MoxaStarburst className="w-5 h-5 text-[#FF5A36] transition-transform duration-500 group-hover:rotate-90" />
            <span>MOHANASUNDAR</span>
            <span className="text-[#FF5A36]">®</span>
          </a>

          {/* Center Flat Editorial Navigation */}
          <ul className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-[#171717]'
                        : 'text-[#686868] hover:text-[#171717]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navActiveUnderline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF5A36]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Rectangular CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="group hidden sm:inline-flex items-center gap-2 border border-[#171717] bg-transparent px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#171717] transition-all duration-200 hover:bg-[#171717] hover:text-[#F5F3EE]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 border border-[#171717] bg-[#F5F3EE] text-[#171717]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#171717] text-[#F5F3EE] flex flex-col justify-between pt-24 pb-10 px-6 sm:px-10 lg:hidden"
          >
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FF5A36] mb-4">
                Navigation
              </p>
              {navLinks.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`flex items-center justify-between border-b border-[#F5F3EE]/15 py-4 font-heading text-2xl sm:text-3xl font-bold transition-colors ${
                      isActive ? 'text-[#FF5A36]' : 'text-[#F5F3EE] hover:text-[#FF5A36]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#F5F3EE]/40">
                        0{idx + 1}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-5 h-5 opacity-70" />
                  </a>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#F5F3EE]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#F5F3EE]/50">
                  Direct Contact
                </p>
                <a
                  href={personalInfo.emailHref}
                  className="text-sm text-[#F5F3EE] hover:text-[#FF5A36]"
                >
                  {personalInfo.email}
                </a>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 bg-[#FF5A36] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
