import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileText, Printer, X } from 'lucide-react';
import { aboutData, educationData, personalInfo } from '../data/portfolioData';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import AnimatedCounter from './AnimatedCounter';

/**
 * Section 03 - Moxa-style Asymmetric About Me + Segmented Black & Cream Stats Strip.
 */
export default function About() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = 'Mohanasundar_S_Resume.pdf';
      link.click();
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#F5F3EE]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Statement Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#171717] mb-4">
              <span>MOHANASUNDAR</span>
              <MoxaStarburst className="w-3 h-3 text-[#FF5A36]" />
              <span className="text-[#686868]">{aboutData.label}</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#171717]">
              {aboutData.heading}
            </h2>

            <div className="mt-7">
              <button
                type="button"
                onClick={handleResumeClick}
                className="group inline-flex items-center gap-2.5 bg-[#171717] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors duration-200 hover:bg-[#FF5A36] cursor-pointer"
              >
                <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Narrative + 3-Column Metadata Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="font-heading text-xl sm:text-2xl font-semibold leading-snug text-[#171717]">
              {aboutData.paragraphs[0]}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#686868]">
              {aboutData.paragraphs[1]}
            </p>

            {/* Moxa 3-Column Quick Metadata Strip */}
            <div className="mt-8 pt-6 border-t border-[#171717]/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A36]">
                  Based In
                </p>
                <p className="mt-1 font-heading text-base font-bold text-[#171717]">
                  Chennai, India
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A36]">
                  Discipline
                </p>
                <p className="mt-1 font-heading text-base font-bold text-[#171717]">
                  UI/UX · Data · Training
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A36]">
                  Training Reach
                </p>
                <p className="mt-1 font-heading text-base font-bold text-[#171717]">
                  TN · PY · AP
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Moxa Signature Full-Width Segmented Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 sm:mt-16 border border-[#171717] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#171717]"
        >
          {aboutData.stats.map((stat, idx) => {
            // Invert the 2nd stat cell in solid dark #171717 matching the Moxa screenshot
            const isHighlighted = idx === 1;
            return (
              <div
                key={stat.label}
                className={`p-6 sm:p-8 text-center transition-colors duration-300 ${
                  isHighlighted
                    ? 'bg-[#171717] text-[#F5F3EE]'
                    : 'bg-[#F5F3EE] text-[#171717] hover:bg-[#FFFFFF]'
                }`}
              >
                <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p
                  className={`mt-2 text-xs font-bold uppercase tracking-[0.18em] ${
                    isHighlighted ? 'text-[#F5F3EE]/85' : 'text-[#171717]'
                  }`}
                >
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p
                    className={`mt-1.5 text-[11px] leading-snug ${
                      isHighlighted ? 'text-[#F5F3EE]/65' : 'text-[#686868]'
                    }`}
                  >
                    {stat.sublabel}
                  </p>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Resume Summary / Print Modal */}
      <AnimatePresence>
        {resumeModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Resume Preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#171717]/75 backdrop-blur-sm p-4"
            onClick={() => setResumeModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl border-2 border-[#171717] bg-[#F5F3EE] p-6 sm:p-8 shadow-[10px_10px_0px_#171717]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#171717]/20 pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-[#FF5A36]">
                    <FileText className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#171717]">
                      {personalInfo.fullName} — Resume Snapshot
                    </h3>
                    <p className="text-xs text-[#686868]">{personalInfo.title}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  aria-label="Close resume modal"
                  className="p-2 text-[#171717] hover:bg-[#EAE8E1] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm text-[#686868]">
                <p>
                  A standalone PDF file has not been linked to{' '}
                  <code className="bg-[#EAE8E1] px-1.5 py-0.5 text-xs text-[#171717]">
                    personalInfo.resumeUrl
                  </code>{' '}
                  yet. You can print or save this portfolio profile as PDF, or request the resume directly via email.
                </p>
                <div className="border border-[#171717] bg-[#FFFFFF] p-4 space-y-2 text-xs sm:text-sm">
                  <p className="font-bold text-[#171717]">Quick Profile Summary</p>
                  <p>
                    <strong className="text-[#171717]">Current Role:</strong> UI/UX Designer &amp; Technical Trainer at VEI Technologies (Jan 2025 – Present)
                  </p>
                  <p>
                    <strong className="text-[#171717]">Education:</strong> {educationData.degree} ({educationData.cgpa})
                  </p>
                  <p>
                    <strong className="text-[#171717]">Contact:</strong> {personalInfo.email} · {personalInfo.phone}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setResumeModalOpen(false);
                    setTimeout(() => window.print(), 200);
                  }}
                  className="inline-flex items-center gap-2 border border-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#171717] hover:bg-[#EAE8E1] cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save as PDF</span>
                </button>
                <a
                  href={`${personalInfo.emailHref}?subject=Resume%20Request%20-%20Mohanasundar%20S`}
                  className="inline-flex items-center gap-2 bg-[#FF5A36] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#171717]"
                >
                  <span>Request PDF via Email</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
