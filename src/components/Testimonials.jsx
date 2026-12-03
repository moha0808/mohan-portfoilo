import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Info, Quote } from 'lucide-react';
import { testimonialsData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

/**
 * Section 11 - Sharp-bordered Moxa-style Testimonials Carousel
 * clearly marking sample placeholder entries until real quotes are supplied.
 */
export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = testimonialsData.items;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const current = items[activeIndex];

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 bg-[#F5F3EE] border-t border-[#171717]/15"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={testimonialsData.label}
          heading={testimonialsData.heading}
          className="mb-6"
        />

        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 border border-[#171717]/25 bg-[#FFFFFF] px-4 py-1.5 text-xs text-[#686868]">
            <Info className="w-3.5 h-3.5 shrink-0 text-[#FF5A36]" />
            <span>{testimonialsData.disclaimer}</span>
          </div>
        </div>

        <div className="border border-[#171717] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12">
          <div className="flex items-center justify-between gap-4 mb-6">
            <span className="inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-[#FF5A36]">
              <Quote className="w-4 h-4" />
            </span>

            {current.isPlaceholder && (
              <span className="bg-[#FF5A36] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                Sample Placeholder
              </span>
            )}
          </div>

          <div className="min-h-[140px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="font-editorial text-lg sm:text-xl lg:text-2xl font-normal leading-relaxed text-[#171717]"
              >
                &ldquo;{current.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 pt-6 border-t border-[#171717]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center bg-[#171717] font-heading text-xs font-bold text-[#F5F3EE]"
              >
                {current.initials}
              </div>
              <div>
                <p className="font-heading text-sm sm:text-base font-bold text-[#171717]">
                  {current.name}
                </p>
                <p className="text-xs text-[#686868]">
                  {current.designation} · {current.organization}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 mr-3">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`h-2 transition-all duration-200 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-[#FF5A36]'
                        : 'w-2 bg-[#171717]/20 hover:bg-[#171717]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#171717] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F3EE] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-[#F5F3EE] transition-colors hover:bg-[#FF5A36] cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
