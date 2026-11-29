import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { MoxaStarburst } from '../assets/icons/BrandMark';
import SectionHeading from './SectionHeading';

/**
 * Section 08 - Experience section styled after Moxa's bordered full-width rows,
 * complete with peeking solid orange starburst and bottom full-width black bar.
 */
export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 bg-[#F5F3EE] overflow-hidden"
    >
      {/* Solid Orange Starburst Peeking From Right Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-14 bottom-24"
      >
        <MoxaStarburst className="w-32 h-32 text-[#FF5A36]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 relative z-10">
        <SectionHeading
          label={experienceData.label}
          heading={experienceData.heading}
          className="mb-14"
        />

        <div className="space-y-4">
          {experienceData.items.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="border border-[#171717] bg-[#F5F3EE] p-6 sm:p-8 transition-colors duration-200 hover:bg-[#FFFFFF]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Role & Duration Column */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A36]">
                    <span>{item.duration}</span>
                    <span>·</span>
                    <span>{item.location}</span>
                  </div>

                  <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-[#171717]">
                    {item.company}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm font-semibold text-[#171717]/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#FF5A36]" />
                      {item.position}
                    </span>
                    {item.isCurrent && (
                      <span className="bg-[#171717] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F5F3EE]">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#686868]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#686868]" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#686868]" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Right Responsibilities Column */}
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 lg:border-l lg:border-[#171717]/15 lg:pl-7">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#686868] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5A36]"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Full-Width Black CTA Bar Matching Moxa's Articles Footer */}
        <a
          href="#education"
          className="mt-6 block w-full bg-[#171717] py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#F5F3EE] transition-colors hover:bg-[#FF5A36]"
        >
          View Academic Background &amp; Credentials ↓
        </a>
      </div>
    </section>
  );
}
