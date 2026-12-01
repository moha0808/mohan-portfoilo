import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  X,
} from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { projectsSection } from '../data/portfolioData';

const loanChartSample = [
  { g: 'A', v: 42 },
  { g: 'B', v: 78 },
  { g: 'C', v: 64 },
  { g: 'D', v: 92 },
  { g: 'E', v: 55 },
];

/**
 * Tilted mini screen preview mounted inside each horizontal curved project card,
 * matching the angled website/app mockups observed in the reference stills.
 */
function TiltedCardPreview({ type }) {
  if (type === 'analytics') {
    return (
      <div className="h-full w-full bg-[#090D16] p-3.5 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] uppercase tracking-wider text-sky-400 font-bold">
          <span>Loan Risk BI</span>
          <span>Python + Power BI</span>
        </div>
        <div className="my-2">
          <p className="font-heading text-xs font-bold leading-tight">
            Credit Default &amp; DTI Insights
          </p>
          <p className="text-[9px] text-slate-400 mt-0.5">
            PivotTables · Seaborn · EDA
          </p>
        </div>
        <div className="h-24 w-full rounded-lg bg-white/[0.04] p-1.5 border border-white/10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={loanChartSample}>
              <Area
                type="monotone"
                dataKey="v"
                stroke="#38BDF8"
                strokeWidth={2}
                fill="#38BDF8"
                fillOpacity={0.25}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (type === 'newagenxt') {
    return (
      <div className="h-full w-full bg-[#111111] p-3.5 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <span className="font-heading text-[10px] font-bold tracking-wider">
            NEWAGENXT<span className="text-[#FF5A36]">.</span>
          </span>
          <span className="rounded bg-[#FF5A36] px-1.5 py-0.5 text-[8px] font-bold uppercase">
            Figma
          </span>
        </div>
        <div className="my-2">
          <p className="text-[8px] uppercase tracking-widest text-[#FF5A36] font-bold">
            Agency × SaaS
          </p>
          <p className="font-heading text-xs font-bold leading-snug mt-0.5">
            Next-Generation Digital Agency Platform
          </p>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded bg-white/10 p-2 text-[8px]">Layout Grid</div>
          <div className="rounded bg-[#FF5A36]/20 border border-[#FF5A36]/40 p-2 text-[8px]">
            SaaS Modules
          </div>
        </div>
      </div>
    );
  }

  if (type === 'carewise') {
    return (
      <div className="h-full w-full bg-[#F8FAFC] p-3.5 text-[#0F172A] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-heading text-[10px] font-bold text-teal-700">
            CareWise
          </span>
          <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[8px] font-bold text-white">
            Telehealth
          </span>
        </div>
        <div className="my-2 space-y-1.5">
          <div className="rounded-lg bg-teal-50 border border-teal-200 p-2 text-[9px] font-semibold">
            Find Specialists &amp; Fees
          </div>
          <div className="rounded-lg bg-slate-100 p-2 text-[9px]">
            Digital Rx &amp; Lab Reports
          </div>
        </div>
        <div className="rounded-lg bg-teal-700 py-1.5 text-center text-[9px] font-bold text-white">
          Book Video Consult
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#FFFBEB] p-3.5 text-[#1C1917] flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-heading text-[10px] font-bold text-amber-800">
          E-Stationery
        </span>
        <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[8px] font-bold text-white">
          Flutter
        </span>
      </div>
      <div className="my-2 space-y-1.5">
        <div className="rounded bg-white border border-amber-200 p-2 text-[9px] font-semibold">
          Xerox &amp; Stationery Catalog
        </div>
        <div className="rounded bg-amber-100 p-2 text-[9px]">
          Live Firestore Order Tracking
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1 text-center text-[8px] font-bold">
        <span className="rounded bg-stone-900 text-white py-1">Browse</span>
        <span className="rounded bg-stone-900 text-white py-1">Order</span>
        <span className="rounded bg-amber-600 text-white py-1">Track</span>
      </div>
    </div>
  );
}

/**
 * Section 04 - Horizontal curved colorful 3D project cards layered above the keyboard platform,
 * matching the gallery observed at 61.8s–102.59s in the reference recording.
 */
export default function Projects() {
  const railRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const scrollByCard = (direction) => {
    if (!railRef.current) return;
    const step = window.innerWidth < 640 ? 320 : 480;
    railRef.current.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      className="relative z-20 py-24 sm:py-32 overflow-hidden"
    >
      {/* Centered Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-3xl px-5 text-center mb-10 sm:mb-14"
      >
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
          {projectsSection.heading}
        </h2>
        <p className="mt-2.5 text-xs sm:text-sm font-medium text-slate-400">
          {projectsSection.subtitle}
        </p>
      </motion.div>

      {/* Horizontal 3D Project Carousel */}
      <div className="relative">
        <div
          ref={railRef}
          className="no-scrollbar flex items-stretch gap-6 sm:gap-8 overflow-x-auto px-6 sm:px-14 lg:px-24 pb-8 pt-4 snap-x snap-mandatory"
        >
          {projectsSection.items.map((project, idx) => (
            <motion.article
              key={project.assetId}
              data-slot={project.assetId}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              aria-label={`Open details for ${project.title}`}
              className={`group relative snap-center shrink-0 w-[85vw] sm:w-[440px] lg:w-[490px] h-[290px] sm:h-[325px] rounded-2xl bg-gradient-to-br ${project.gradient} border border-white/15 p-5 sm:p-6 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] cursor-pointer text-white`}
            >
              {/* Subtle Curved Light Bands Behind Content */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-xl"
              />

              {/* Left Text + Floating Tech Marks */}
              <div className="relative z-10 flex h-full w-[54%] flex-col justify-between pr-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
                    {project.category}
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-bold leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Floating Rotated Tech Badges matching reference cards */}
                <div className="flex items-center gap-3 my-2">
                  {project.floatingMarks.map((mark, mIdx) => (
                    <span
                      key={mark}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-black/35 backdrop-blur-sm font-heading text-xs font-bold shadow-lg ${
                        mIdx === 0
                          ? '-rotate-12'
                          : mIdx === 1
                          ? 'rotate-6 translate-y-2'
                          : '-rotate-6 -translate-y-1'
                      }`}
                    >
                      {mark}
                    </span>
                  ))}
                </div>

                <div>
                  <p className="text-xs sm:text-sm font-medium text-white/90 line-clamp-2">
                    {project.tagline}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80 group-hover:text-white">
                    <span>{project.buttonLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Right Angled 3D Tilted Preview Window */}
              <div className="absolute right-3 sm:right-4 top-5 bottom-3 w-[44%] rotate-[-9deg] translate-y-2 rounded-xl border border-white/25 shadow-2xl overflow-hidden transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-[1.03]">
                <TiltedCardPreview type={project.mockupType} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Carousel Prev / Next Controls */}
        <div className="mx-auto flex items-center justify-center gap-3 mt-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll projects left"
            className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:border-white/40 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs text-slate-400">
            Click any card for specifications or live links
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll projects right"
            className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:border-white/40 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0C101B] p-6 sm:p-8 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-400">
                    PROJECT {selectedProject.number} · {selectedProject.category}
                  </span>
                  <h3 className="mt-1 font-heading text-2xl font-bold">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-sky-400 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {selectedProject.linkPendingNote && (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-xs sm:text-sm text-slate-300">
                  <Info className="w-4 h-4 shrink-0 text-sky-400 mt-0.5" />
                  <span>{selectedProject.linkPendingNote}</span>
                </div>
              )}

              <div className="mt-7 flex justify-end gap-3">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-[#07090F] hover:bg-slate-200"
                  >
                    <span>{selectedProject.buttonLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
