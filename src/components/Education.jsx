import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

/**
 * Section 09 - Sharp-bordered Moxa-style Education card.
 */
export default function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 bg-[#F5F3EE] border-t border-[#171717]/15"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={educationData.label}
          heading={educationData.heading}
          className="mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="border border-[#171717] bg-[#FFFFFF] p-7 sm:p-10 shadow-[6px_6px_0px_#171717]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/15 pb-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center bg-[#171717] text-[#FF5A36]">
                <GraduationCap className="w-6 h-6" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5A36]">
                  Undergraduate Engineering
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171717]">
                  {educationData.degree}
                </h3>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 border border-[#171717] bg-[#F5F3EE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#171717]">
              <Calendar className="w-3.5 h-3.5 text-[#FF5A36]" />
              {educationData.duration}
            </span>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-base sm:text-lg font-semibold text-[#171717]">
                {educationData.institution}
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs sm:text-sm text-[#686868]">
                <Award className="w-4 h-4 text-[#FF5A36]" />
                <span>{educationData.achievementLabel}</span>
              </p>
            </div>

            <div className="inline-flex items-baseline gap-2.5 bg-[#171717] px-5 py-2.5 text-[#F5F3EE] self-start sm:self-auto">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5F3EE]/70">
                CGPA
              </span>
              <span className="font-heading text-xl font-bold text-[#FF5A36]">
                {educationData.cgpa}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
