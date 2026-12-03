import { motion } from 'framer-motion';
import { Award, BadgeCheck, BarChart3, Sparkles, Users } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import SectionHeading from './SectionHeading';

const iconMap = {
  award: Award,
  badge: BadgeCheck,
  users: Users,
  chart: BarChart3,
  sparkles: Sparkles,
};

/**
 * Section 10 - Achievements styled after Moxa's signature bordered list rows,
 * complete with numbered square badges, highlighted dark focal row, and peeking starburst.
 */
export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 bg-[#F5F3EE] overflow-hidden"
    >
      {/* Decorative Orange Starburst Peeking From Right Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-14 top-1/2 -translate-y-1/2"
      >
        <MoxaStarburst className="w-28 h-28 text-[#FF5A36]" />
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 relative z-10">
        <SectionHeading
          label={achievementsData.label}
          heading={achievementsData.heading}
          className="mb-12"
        />

        <div className="space-y-4">
          {achievementsData.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || Award;
            // Highlight the 3rd row (index 2: 1,000+ students training milestone) in solid black matching Moxa's Awards section
            const isHighlighted = idx === 2;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#171717] px-5 sm:px-7 py-5 transition-colors duration-200 ${
                  isHighlighted
                    ? 'bg-[#171717] text-[#F5F3EE]'
                    : 'bg-[#F5F3EE] text-[#171717] hover:bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center font-heading text-xs font-bold ${
                      isHighlighted
                        ? 'bg-[#FF5A36] text-white'
                        : 'bg-[#171717] text-[#F5F3EE]'
                    }`}
                  >
                    {idx + 1}
                  </span>

                  <div>
                    <h3 className="font-heading text-base sm:text-lg font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs ${
                        isHighlighted ? 'text-[#F5F3EE]/65' : 'text-[#686868]'
                      }`}
                    >
                      {item.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pl-12 sm:pl-0 shrink-0">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                      isHighlighted ? 'text-[#FF5A36]' : 'text-[#686868]'
                    }`}
                  >
                    {item.category}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${
                      isHighlighted ? 'text-[#FF5A36]' : 'text-[#171717]'
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
