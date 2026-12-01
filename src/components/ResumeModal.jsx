import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Printer, X } from 'lucide-react';
import { experienceSection, personalInfo } from '../data/portfolioData';

/**
 * Clean dark-glass Resume Snapshot & Print-to-PDF modal.
 */
export default function ResumeModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0C101B] p-6 sm:p-8 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#07090F]">
                  <FileText className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold">
                    {personalInfo.fullName} — Resume
                  </h3>
                  <p className="text-xs text-slate-400">{personalInfo.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-300">
              <p>
                Attach a downloadable PDF path to{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-sky-300">
                  personalInfo.resumeUrl
                </code>{' '}
                when ready, or print/save this profile summary as PDF right now.
              </p>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2 text-xs sm:text-sm">
                <p>
                  <strong className="text-white">Current Role:</strong>{' '}
                  {experienceSection.items[0].position} at{' '}
                  {experienceSection.items[0].company} (
                  {experienceSection.items[0].duration})
                </p>
                <p>
                  <strong className="text-white">Training Reach:</strong> 1,000+
                  students across Tamil Nadu, Pondicherry &amp; Andhra Pradesh
                </p>
                <p>
                  <strong className="text-white">Education:</strong>{' '}
                  {experienceSection.education.degree} (
                  {experienceSection.education.cgpa})
                </p>
                <p>
                  <strong className="text-white">Contact:</strong>{' '}
                  {personalInfo.email} · {personalInfo.phone}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setTimeout(() => window.print(), 200);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
              <a
                href={`${personalInfo.emailHref}?subject=Resume%20Request%20-%20Mohanasundar%20S`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#07090F] hover:bg-slate-200"
              >
                <span>Request PDF via Email</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
