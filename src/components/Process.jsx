import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processData } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimation';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 07 - Sharp-edged dark contrast Design Process section with GSAP progress bar.
 */
export default function Process() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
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

        {/* Animated Horizontal Timeline Connector (Desktop) */}
        <div className="hidden lg:block relative h-[3px] bg-[#F5F3EE]/15 mb-8 overflow-hidden">
          <div
            ref={lineRef}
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
