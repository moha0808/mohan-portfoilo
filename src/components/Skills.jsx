import { motion } from 'framer-motion';
import { LineChart, PenTool, SearchCheck, Users, Wrench } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import SectionHeading from './SectionHeading';

const categoryIcons = {
  'UI/UX DESIGN': PenTool,
  'UX RESEARCH': SearchCheck,
  'DATA ANALYTICS': LineChart,
  TOOLS: Wrench,
  'SOFT SKILLS': Users,
};

/**
 * Section 05 - Moxa-inspired Sharp Rectangular Skills Grid
 * featuring a peeking outlined orange starburst and inverted dark focal cell.
 */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 bg-[#F5F3EE] border-t border-[#171717]/15 overflow-hidden"
    >
      {/* Large Outlined Orange Starburst Peeking From Left Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -left-16 top-1/2 -translate-y-1/2"
      >
        <MoxaStarburst outlined className="w-36 h-36 text-[#FF5A36]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 relative z-10">
        <SectionHeading
          label={skillsData.label}
          heading={skillsData.heading}
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {skillsData.categories.map((category, idx) => {
            const Icon = categoryIcons[category.title] || PenTool;
            const colSpanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            // Highlight the 3rd card (Data Analytics) in solid #171717 black matching Moxa's focal cell
            const isDark = idx === 2;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${colSpanClass} border border-[#171717] p-6 sm:p-7 transition-colors duration-200 ${
                  isDark
                    ? 'bg-[#171717] text-[#F5F3EE]'
                    : 'bg-[#F5F3EE] text-[#171717] hover:bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5A36]">
                      {category.accent}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold">
                      {category.title}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center border ${
                      isDark
                        ? 'border-[#F5F3EE]/25 text-[#FF5A36]'
                        : 'border-[#171717] bg-[#FFFFFF] text-[#171717]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className={`border px-2.5 py-1 text-xs font-medium ${
                        isDark
                          ? 'border-[#F5F3EE]/20 bg-[#F5F3EE]/5 text-[#F5F3EE]'
                          : 'border-[#171717]/20 bg-[#FFFFFF] text-[#171717]'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
