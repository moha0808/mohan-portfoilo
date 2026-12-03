import { motion } from 'framer-motion';
import { MoxaStarburst } from '../assets/icons/BrandMark';

/**
 * Centered or left-aligned Moxa-style editorial section heading
 * featuring the signature orange starburst emblem.
 */
export default function SectionHeading({
  label,
  heading,
  description,
  dark = false,
  align = 'center',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      <div className={`mb-3 flex ${isCentered ? 'justify-center' : 'justify-start'}`}>
        <MoxaStarburst className="w-7 h-7 text-[#FF5A36]" />
      </div>

      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight ${
          dark ? 'text-[#F5F3EE]' : 'text-[#171717]'
        }`}
      >
        {heading}
      </h2>

      <p
        className={`mt-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] ${
          dark ? 'text-[#F5F3EE]/65' : 'text-[#686868]'
        }`}
      >
        {label}
      </p>

      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            dark ? 'text-[#F5F3EE]/75' : 'text-[#686868]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
