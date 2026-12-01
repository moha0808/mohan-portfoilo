import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { experienceSection } from '../data/portfolioData';

/**
 * Section 03 - Experience Timeline matching the stacked nocturnal glass cards
 * observed at 27.19s in the reference recording.
 */
export default function Experience() {
  const { heading, subtitle, items, education } = experienceSection;

  return (
    <section
      id="experience"
      className="relative z-20 py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 sm:mb-14"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            {heading}
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm font-medium text-slate-400">
            {subtitle}
          </p>
        </motion.div>

        {/* Stacked Nocturnal Glass Experience Cards */}
        <div className="space-y-4">
          {items.map((item, idx) => (
            <motion.article
              key={item.assetId}
              data-slot={item.assetId}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="glass-panel rounded-xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors hover:border-white/25"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold">
                    {item.position}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-400 mt-0.5">
                    {item.company}
                  </p>
                </div>

                <span className="self-start rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-slate-300 shrink-0">
                  {item.duration}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}

          {/* Academic Credential Row */}
          <motion.div
            data-slot={education.assetId}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="glass-panel rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-sky-400">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-heading text-base sm:text-lg font-bold">
                  {education.degree}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  {education.institution} · {education.duration}
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300 shrink-0">
              {education.cgpa}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
