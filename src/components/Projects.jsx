import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart2,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  LayoutTemplate,
  Leaf,
  Package,
  Smartphone,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { projectsData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const loanMockupData = [
  { grade: 'A', volume: 82 },
  { grade: 'B', volume: 96 },
  { grade: 'C', volume: 74 },
  { grade: 'D', volume: 58 },
  { grade: 'E', volume: 36 },
];

/**
 * Sharp-edged rectangular visual mockups matching Moxa's high-contrast editorial showcase.
 */
function ProjectMockup({ type }) {
  if (type === 'analytics') {
    return (
      <div className="relative h-full w-full bg-[#171717] text-[#F5F3EE] p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 border-b border-[#F5F3EE]/15 pb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#FF5A36]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F3EE]/85">
              Loan Portfolio &amp; Risk Mockup
            </span>
          </div>
          <span className="border border-[#F5F3EE]/25 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#F5F3EE]/70">
            Chart Preview
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-4">
          {[
            { label: 'Dimension', value: 'DTI Ratio' },
            { label: 'Focus', value: 'Charge-Off' },
            { label: 'Stack', value: 'Python + BI' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="border border-[#F5F3EE]/15 bg-[#F5F3EE]/5 p-2.5"
            >
              <p className="text-[10px] uppercase tracking-wider text-[#F5F3EE]/50">
                {kpi.label}
              </p>
              <p className="mt-0.5 font-heading text-xs sm:text-sm font-semibold text-[#F5F3EE]">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        <div className="h-40 sm:h-48 w-full border border-[#F5F3EE]/15 bg-[#F5F3EE]/[0.03] p-3">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={loanMockupData}>
              <defs>
                <linearGradient id="loanAccentGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF5A36" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#FF5A36" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="grade"
                stroke="#9ca3af"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={26}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  borderColor: '#444',
                  borderRadius: '0px',
                  fontSize: '11px',
                  color: '#F5F3EE',
                }}
              />
              <Area
                type="monotone"
                dataKey="volume"
                name="Loan Distribution (Mockup)"
                stroke="#FF5A36"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#loanAccentGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-[#F5F3EE]/55">
          <span>Python · Pandas · Power BI · Excel</span>
          <span>Illustrative Preview</span>
        </div>
      </div>
    );
  }

  if (type === 'carewise') {
    return (
      <div className="relative h-full w-full bg-[#1F1F1F] text-[#F5F3EE] p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#F5F3EE]/15 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F3EE]">
            <Layers className="w-3.5 h-3.5 text-[#FF5A36]" />
            CareWise UI Wireframe
          </span>
          <span className="border border-[#F5F3EE]/25 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#F5F3EE]/70">
            Mockup
          </span>
        </div>

        <div className="my-5 grid grid-cols-2 gap-3 sm:gap-4 items-center">
          <div className="border border-[#F5F3EE]/20 bg-[#F5F3EE] text-[#171717] p-3.5">
            <div className="flex items-center justify-between mb-3">
              <span className="h-2 w-10 bg-[#171717]" />
              <span className="h-3 w-3 bg-[#FF5A36]" />
            </div>
            <p className="font-heading text-xs font-bold">Doctor Discovery</p>
            <div className="mt-2.5 space-y-2">
              {['Cardiology', 'Dermatology', 'Pediatrics'].map((spec, i) => (
                <div
                  key={spec}
                  className={`px-2.5 py-2 text-[11px] font-medium flex items-center justify-between ${
                    i === 0
                      ? 'bg-[#171717] text-[#F5F3EE]'
                      : 'bg-[#EAE8E1] text-[#171717]'
                  }`}
                >
                  <span>{spec}</span>
                  <span className="text-[#FF5A36]">→</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#F5F3EE]/25 bg-[#171717] p-3.5 translate-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A36]">
              Patient Flow
            </p>
            <p className="mt-1 font-heading text-xs font-semibold">
              Booking &amp; Records
            </p>
            <div className="mt-3 space-y-2">
              <div className="border border-[#F5F3EE]/15 bg-[#F5F3EE]/5 p-2 text-[10px]">
                Digital Prescriptions
              </div>
              <div className="border border-[#F5F3EE]/15 bg-[#F5F3EE]/5 p-2 text-[10px]">
                Lab Reports &amp; Family
              </div>
              <div className="bg-[#FF5A36] p-2 text-[10px] font-bold uppercase tracking-wider text-white text-center">
                Video Consult
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#F5F3EE]/60">
          <span>Figma · Patient-First Flows</span>
          <span>Prototype Pending</span>
        </div>
      </div>
    );
  }

  if (type === 'newagenxt') {
    return (
      <div className="relative h-full w-full bg-[#171717] text-[#F5F3EE] p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#F5F3EE]/15 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F3EE]">
            <LayoutTemplate className="w-3.5 h-3.5 text-[#FF5A36]" />
            NEWAGENXT Web Wireframe
          </span>
          <span className="bg-[#FF5A36] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Figma Live
          </span>
        </div>

        <div className="my-4 border border-[#F5F3EE]/20 bg-[#222222] p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#F5F3EE]/10 pb-2">
            <span className="font-heading text-xs font-bold tracking-wider uppercase text-[#F5F3EE]">
              NEWAGENXT<span className="text-[#FF5A36]">.</span>
            </span>
            <div className="flex gap-1.5">
              <span className="h-1.5 w-6 bg-[#F5F3EE]/30" />
              <span className="h-1.5 w-6 bg-[#F5F3EE]/30" />
              <span className="h-1.5 w-6 bg-[#FF5A36]" />
            </div>
          </div>

          <div className="py-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5A36]">
              Digital Agency × SaaS
            </p>
            <p className="mt-1 font-heading text-sm sm:text-base font-bold leading-snug text-[#F5F3EE]">
              Next-Generation Product &amp; Agency Experience
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {['Layout Grid', 'SaaS Modules', 'Design Tokens'].map((block, i) => (
              <div
                key={block}
                className={`border p-2 text-[10px] font-semibold ${
                  i === 1
                    ? 'border-[#FF5A36] bg-[#FF5A36]/15 text-[#F5F3EE]'
                    : 'border-[#F5F3EE]/15 bg-[#171717] text-[#F5F3EE]/80'
                }`}
              >
                {block}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#F5F3EE]/60">
          <span>Figma · SaaS &amp; Agency UI Hierarchy</span>
          <span>Live Design File</span>
        </div>
      </div>
    );
  }

  if (type === 'ecoloop') {
    return (
      <div className="relative h-full w-full bg-[#FFFFFF] text-[#171717] p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#171717]/15 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
            <Leaf className="w-3.5 h-3.5 text-[#FF5A36]" />
            EcoLoop Marketplace UI
          </span>
          <span className="bg-[#FF5A36] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Figma Live
          </span>
        </div>

        <div className="my-4 border border-[#171717] bg-[#F5F3EE] p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#171717]/15 pb-2">
            <span className="font-heading text-xs font-bold tracking-wider uppercase text-[#171717]">
              ECOLOOP<span className="text-[#FF5A36]">.</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#686868]">
              Circular Commerce
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { title: 'Upcycled Goods', tag: 'Verified Eco' },
              { title: 'Zero-Waste Refill', tag: 'Local Hub' },
            ].map((card, i) => (
              <div
                key={card.title}
                className={`border p-3 ${
                  i === 0
                    ? 'border-[#171717] bg-[#171717] text-[#F5F3EE]'
                    : 'border-[#171717] bg-[#FFFFFF] text-[#171717]'
                }`}
              >
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#FF5A36]">
                  {card.tag}
                </span>
                <p className="mt-1 font-heading text-xs font-bold">{card.title}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border border-[#171717]/20 bg-[#FFFFFF] px-3 py-2 text-[10px] font-semibold">
            <span>Sustainability Score &amp; Impact Filter</span>
            <span className="text-[#FF5A36]">Active →</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#686868]">
          <span>Figma · Sustainability Marketplace</span>
          <span>Live Design File</span>
        </div>
      </div>
    );
  }

  if (type === 'stockflow') {
    return (
      <div className="relative h-full w-full bg-[#171717] text-[#F5F3EE] p-5 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#F5F3EE]/15 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F3EE]">
            <Package className="w-3.5 h-3.5 text-[#FF5A36]" />
            StockFlow Enterprise UI
          </span>
          <span className="bg-[#FF5A36] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Figma Live
          </span>
        </div>

        <div className="my-4 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Warehouses', value: 'Multi-Site' },
              { label: 'SKU Status', value: 'In Stock' },
              { label: 'Alerts', value: 'Low-Stock' },
            ].map((kpi) => (
              <div key={kpi.label} className="border border-[#F5F3EE]/15 bg-[#F5F3EE]/5 p-2.5">
                <p className="text-[9px] uppercase tracking-wider text-[#F5F3EE]/50">{kpi.label}</p>
                <p className="mt-0.5 font-heading text-xs font-semibold text-[#F5F3EE]">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-[#F5F3EE]/20 bg-[#222222] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#FF5A36]">
              <span>Inventory Matrix</span>
              <span>Real-Time</span>
            </div>
            {['SKU-1042 · Core Assembly', 'SKU-2088 · Packaging Unit', 'SKU-3190 · Dispatch Batch'].map(
              (row, i) => (
                <div
                  key={row}
                  className="flex items-center justify-between border border-[#F5F3EE]/10 bg-[#171717] px-2.5 py-1.5 text-[10px]"
                >
                  <span>{row}</span>
                  <span className={i === 1 ? 'text-[#FF5A36] font-bold' : 'text-[#F5F3EE]/70'}>
                    {i === 1 ? 'Reorder' : 'Optimal'}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#F5F3EE]/60">
          <span>Figma · Enterprise Inventory Management</span>
          <span>Live Design File</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#FFFFFF] text-[#171717] p-5 sm:p-7 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#171717]/15 pb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
          <Smartphone className="w-3.5 h-3.5 text-[#FF5A36]" />
          E-Stationery App Mockup
        </span>
        <span className="border border-[#171717]/30 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#686868]">
          Mockup
        </span>
      </div>

      <div className="my-5 border border-[#171717] bg-[#F5F3EE] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#686868]">
              Order Pipeline
            </p>
            <p className="font-heading text-sm font-bold text-[#171717]">
              Xerox &amp; Stationery Tracker
            </p>
          </div>
          <span className="bg-[#FF5A36] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
            Firestore Live
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 pt-1">
          {['Browse', 'Upload', 'Order', 'Track'].map((step, i) => (
            <div
              key={step}
              className={`p-2 text-center text-[10px] font-bold uppercase border ${
                i < 3
                  ? 'bg-[#171717] text-[#F5F3EE] border-[#171717]'
                  : 'bg-[#FFFFFF] text-[#FF5A36] border-[#FF5A36]'
              }`}
            >
              {step}
            </div>
          ))}
        </div>

        <div className="h-20 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={[
                { name: 'Print', val: 65 },
                { name: 'Bind', val: 42 },
                { name: 'Paper', val: 78 },
                { name: 'Pens', val: 55 },
              ]}
            >
              <Bar dataKey="val" fill="#171717" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#686868]">
        <span>Figma · Flutter · Firebase Firestore</span>
        <span>UI Concept Preview</span>
      </div>
    </div>
  );
}

/**
 * Section 06 - Moxa-style Alternating Portfolio Showcase.
 */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#F5F3EE] border-t border-[#171717]/15"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={projectsData.label}
          heading={projectsData.heading}
          className="mb-16"
        />

        <div className="space-y-16 lg:space-y-20">
          {projectsData.items.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Sharp Rectangular Thumbnail / Mockup */}
                <div
                  data-cursor="project"
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="h-[310px] sm:h-[360px] border border-[#171717] overflow-hidden shadow-[6px_6px_0px_#171717] transition-transform duration-300 hover:-translate-y-1">
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block bg-[#FF5A36] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#686868]">
                      PROJECT {project.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl font-bold leading-tight text-[#171717]">
                    {project.title}
                  </h3>

                  <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#686868]">
                    {project.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {project.highlights.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#171717]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#FF5A36] mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-[#171717]/25 bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#171717]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b-2 border-[#171717] pb-0.5 text-sm font-bold text-[#171717] transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
                      >
                        <span>{project.buttonLabel}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 border-b-2 border-[#171717] pb-0.5 text-sm font-bold text-[#171717] transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36] cursor-pointer"
                      >
                        <span>{project.buttonLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold uppercase tracking-wider text-[#686868] hover:text-[#171717] cursor-pointer"
                    >
                      Read More →
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Specification Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#171717]/75 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto border-2 border-[#171717] bg-[#F5F3EE] p-6 sm:p-8 shadow-[10px_10px_0px_#171717]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#171717]/20 pb-4">
                <div>
                  <span className="inline-block bg-[#FF5A36] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                    PROJECT {selectedProject.number} · {selectedProject.category}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#171717]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 text-[#171717] hover:bg-[#EAE8E1] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#686868]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#171717] mb-3">
                  Complete {selectedProject.highlightsLabel}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 border border-[#171717]/25 bg-[#FFFFFF] p-3 text-xs sm:text-sm text-[#171717]"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#FF5A36] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#171717] mb-2.5">
                  Tools &amp; Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#171717]/25 bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.linkPendingNote && (
                <div className="mt-6 flex items-start gap-2.5 border border-[#171717]/25 bg-[#EAE8E1] p-4 text-xs sm:text-sm text-[#171717]">
                  <Info className="w-4 h-4 shrink-0 text-[#FF5A36] mt-0.5" />
                  <span>{selectedProject.linkPendingNote}</span>
                </div>
              )}

              <div className="mt-7 flex justify-end gap-3">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF5A36] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    <span>{selectedProject.buttonLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="border border-[#171717] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#EAE8E1] cursor-pointer"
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
