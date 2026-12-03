import { motion } from 'framer-motion';
import { processData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

/**
 * Dark contrast Design Process section with simple Framer Motion reveal.
 */
export default function Process() {
  return (
    <section
      id="process"
      className="relative py-20 sm:py-24 bg-[#171717] text-[#F5F3EE] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={processData.label}
          heading={processData.heading}
          dark
          className="mb-12"
        />

        {/* Horizontal Timeline Connector (Desktop) */}
        <div className="hidden lg:block relative h-[3px] bg-[#F5F3EE]/15 mb-8 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 right-0 bg-[#FF5A36] origin-left"
          />
        </div>

        {/* 6-Step Sharp Rectangular Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {processData.steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group border border-[#F5F3EE]/20 bg-[#F5F3EE]/[0.03] p-6 sm:p-7 transition-colors duration-200 hover:border-[#FF5A36] hover:bg-[#F5F3EE]/[0.06]"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="bg-[#FF5A36] px-2.5 py-0.5 text-[11px] font-mono font-bold text-white">
                  STEP {item.step}
                </span>
                <span className="h-2 w-2 bg-[#F5F3EE]/25 transition-colors group-hover:bg-[#FF5A36]" />
              </div>

              <h3 className="font-heading text-xl font-bold tracking-wide text-[#F5F3EE]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F3EE]/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
