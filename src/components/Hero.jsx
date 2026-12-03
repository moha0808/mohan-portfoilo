import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import portraitImage from '../assets/images/mohanasundar-portrait.jpg';
import { heroData, personalInfo } from '../data/portfolioData';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Section 02 - Exact Moxa-inspired Hero Section.
 * Bold editorial uppercase typography with inline orange starburst,
 * large outlined starburst behind the portrait, rectangular CTAs,
 * and angled full-bleed black marquee strip.
 */
export default function Hero({ onNavigate }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleNav = (e, href) => {
    e.preventDefault();
    onNavigate?.(href);
  };

  const marqueeItems = [
    'UI/UX DESIGN',
    'DATA ANALYTICS',
    'TECHNICAL TRAINING',
    'DESIGN SYSTEMS',
    'POWER BI',
    'PYTHON & SQL',
    'FLUTTER APPS',
  ];

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 lg:pt-32 overflow-hidden bg-[#F5F3EE]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pb-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Moxa Editorial Typography Column */}
          <div className="lg:col-span-7 pb-4 lg:pb-12">
            {/* Availability & Greeting Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <span className="inline-flex items-center gap-2 border border-[#171717] bg-[#FFFFFF] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#171717]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A36] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A36]" />
                </span>
                {personalInfo.availability}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#686868]">
                {heroData.intro}
              </span>
            </motion.div>

            {/* Oversized Moxa-style Condensed Editorial Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl sm:text-5xl md:text-[3.4rem] xl:text-[3.85rem] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#171717]"
            >
              Designing{' '}
              <span className="text-[#FF5A36]">Digital</span>
              <span className="inline-flex items-center align-middle mx-2.5 -mt-1.5">
                <MoxaStarburst className="w-7 h-7 sm:w-9 sm:h-9 text-[#FF5A36]" />
              </span>
              <br className="hidden sm:inline" />
              Experiences That Make an Impact.
            </motion.h1>

            {/* Inline Discipline Strip (Moxa signature: DESIGN ✳ DEVELOPMENT ✳ WEBFLOW) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#171717]"
            >
              <span>UI/UX Design</span>
              <MoxaStarburst className="w-3.5 h-3.5 text-[#FF5A36]" />
              <span>Data Analytics</span>
              <MoxaStarburst className="w-3.5 h-3.5 text-[#FF5A36]" />
              <span>Technical Training</span>
            </motion.div>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#686868]"
            >
              {heroData.description}
            </motion.p>

            {/* Sharp Rectangular Action Buttons (Moxa Style) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => handleNav(e, '#projects')}
                className="group inline-flex items-center gap-2.5 bg-[#171717] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#F5F3EE] transition-colors duration-200 hover:bg-[#FF5A36]"
              >
                <span>{heroData.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="group inline-flex items-center gap-2.5 border border-[#171717] bg-transparent px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#171717] transition-colors duration-200 hover:bg-[#171717] hover:text-[#F5F3EE]"
              >
                <span>{heroData.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF5A36] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Portrait + Signature Outlined Orange Starburst Behind Portrait */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[380px] flex items-end justify-center pt-6"
            >
              {/* Large Outlined Orange Starburst Behind Portrait */}
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -top-2 sm:top-0 left-1/2 -translate-x-1/2 z-0"
              >
                <MoxaStarburst
                  outlined
                  className="w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] text-[#FF5A36]"
                />
              </motion.div>

              {/* Sharp Rectangular Portrait Frame */}
              <div className="relative z-10 w-[280px] sm:w-[320px] border-2 border-[#171717] bg-[#FFFFFF] p-2 shadow-[8px_8px_0px_#171717]">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE8E1]">
                  <img
                    src={portraitImage}
                    alt="Portrait photograph of Mohanasundar S, UI/UX Designer, Data Analytics Professional, and Technical Trainer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#171717]/15 pt-2 px-1">
                  <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#171717]">
                    {personalInfo.fullName}
                  </span>
                  <span className="text-[11px] font-medium text-[#686868]">
                    Chennai, IN
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Signature Tilted Black Marquee Strip */}
      <div className="relative z-20 -mt-2 mb-6 -rotate-[1.6deg] scale-[1.03] bg-[#171717] text-[#F5F3EE] py-3.5 sm:py-4 border-y border-[#171717] overflow-hidden shadow-md">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 px-4 shrink-0">
              {marqueeItems.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-7 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#F5F3EE]"
                >
                  <span>{item}</span>
                  <MoxaStarburst className="w-3.5 h-3.5 text-[#FF5A36]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
