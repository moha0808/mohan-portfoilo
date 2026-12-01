import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { FaBehance, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import portraitImage from '../assets/images/mohanasundar-portrait.jpg';
import { personalInfo, socialLinks } from '../data/portfolioData';

const iconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  behance: FaBehance,
};

/**
 * Section 01 - Nocturnal Hero matching the reference composition:
 * Left stacked oversized name, role subtitle, crisp white Resume CTA,
 * Hire Me + social buttons, and floating 3D keyboard on the right.
 */
export default function Hero({ onNavigate, onOpenResume }) {
  const handleResume = () => {
    if (personalInfo.resumeUrl) {
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = 'Mohanasundar_S_Resume.pdf';
      link.click();
    } else {
      onOpenResume?.();
    }
  };

  return (
    <section
      id="home"
      className="relative z-20 min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-5 sm:px-8 lg:px-12 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-7xl my-auto">
        <div className="max-w-lg pointer-events-auto">
          {/* Compact Portrait + Availability Chip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] pr-4 p-1 backdrop-blur-sm"
          >
            <img
              src={portraitImage}
              alt="Portrait of Mohanasundar S"
              className="h-9 w-9 rounded-full object-cover object-top"
            />
            <span className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-sm sm:text-base font-medium text-slate-400"
          >
            {personalInfo.greeting}
          </motion.p>

          {/* Oversized Stacked Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 font-heading text-5xl sm:text-6xl lg:text-[4.6rem] font-bold leading-[0.95] tracking-tight"
          >
            <span className="block">{personalInfo.heroLine1}</span>
            <span className="block mt-1">{personalInfo.heroLine2}</span>
          </motion.h1>

          {/* Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base font-medium text-slate-400"
          >
            {personalInfo.role}
          </motion.p>

          {/* Action Buttons matching Reference Layout: Wide White Resume + Hire Me + Social Squares */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-6 w-full max-w-[260px] space-y-2.5"
          >
            <button
              type="button"
              onClick={handleResume}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#07090F] shadow-sm transition-all hover:bg-slate-200 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>

            <div className="grid grid-cols-4 gap-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="glass-panel col-span-1 flex items-center justify-center rounded-lg py-2.5 text-xs font-semibold transition-colors hover:border-sky-400/60"
              >
                Hire Me
              </a>

              {socialLinks.map((item) => {
                const Icon = iconMap[item.id];
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="glass-panel flex items-center justify-center rounded-lg py-2.5 transition-colors hover:border-sky-400/60"
                  >
                    {Icon ? <Icon className="w-4 h-4" /> : item.short}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Center Scroll Capsule Indicator */}
      <div className="mx-auto flex justify-center pb-2 pointer-events-auto">
        <a
          href="#tech-stack"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('#tech-stack');
          }}
          aria-label="Scroll to Tech Stack"
          className="inline-flex h-10 w-5 items-start justify-center rounded-full border border-white/45 p-1.5 transition-opacity hover:opacity-80"
        >
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-white"
          />
        </a>
      </div>
    </section>
  );
}
