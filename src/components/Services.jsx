import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, GraduationCap } from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { FigmaCraftIcon } from '../assets/icons/BrandMark';
import SectionHeading from './SectionHeading';

function ServiceIcon({ iconKey }) {
  if (iconKey === 'figma') {
    return <FigmaCraftIcon className="w-6 h-6" />;
  }
  if (iconKey === 'analytics') {
    return <BarChart3 className="w-6 h-6" />;
  }
  return <GraduationCap className="w-6 h-6" />;
}

/**
 * Section 04 - Moxa-style 2x2 Sharp Rectangular Services Grid
 * with an inverted dark #171717 card matching the Moxa template.
 */
export default function Services() {
  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-[#F5F3EE] border-t border-[#171717]/15"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={servicesData.label}
          heading={servicesData.heading}
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.items.map((service, idx) => {
            // Invert bottom-left card (index 2: Technical Training) to match Moxa's dark 2x2 cell
            const isDark = idx === 2;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group flex flex-col justify-between border border-[#171717] p-7 sm:p-8 transition-colors duration-300 ${
                  isDark
                    ? 'bg-[#171717] text-[#F5F3EE]'
                    : 'bg-[#F5F3EE] text-[#171717] hover:bg-[#FFFFFF]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center border ${
                        isDark
                          ? 'border-[#F5F3EE]/25 text-[#FF5A36]'
                          : 'border-[#171717] bg-[#FFFFFF] text-[#171717]'
                      }`}
                    >
                      <ServiceIcon iconKey={service.iconKey} />
                    </span>
                    <span
                      className={`font-mono text-xs font-bold ${
                        isDark ? 'text-[#FF5A36]' : 'text-[#686868]'
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold tracking-tight">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isDark ? 'text-[#F5F3EE]/75' : 'text-[#686868]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-5 border-t ${
                    isDark ? 'border-[#F5F3EE]/15' : 'border-[#171717]/15'
                  }`}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className={`border px-2.5 py-1 text-[11px] font-medium ${
                          isDark
                            ? 'border-[#F5F3EE]/20 bg-[#F5F3EE]/5 text-[#F5F3EE]/90'
                            : 'border-[#171717]/20 bg-[#FFFFFF] text-[#171717]'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* 4th Balancing Grid Cell for Complete 2x2 Moxa Symmetry */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-col justify-between border border-[#171717] bg-[#FFFFFF] p-7 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="bg-[#FF5A36] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  Multidisciplinary Edge
                </span>
                <span className="font-mono text-xs font-bold text-[#686868]">
                  04
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold tracking-tight text-[#171717]">
                DESIGN × DATA × MENTORSHIP
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#686868]">
                Combining product UX craft, analytical intelligence, and hands-on technical workshops so teams and learners ship measurable outcomes.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#171717]/15 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                Start a Conversation
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#171717] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F3EE] transition-colors hover:bg-[#FF5A36]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
