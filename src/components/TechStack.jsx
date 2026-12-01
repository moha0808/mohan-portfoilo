import { motion } from 'framer-motion';
import { keyboardKeys, techStackSection } from '../data/portfolioData';

/**
 * Section 02 - Tech Stack / Skills section anchored around the centered 3D keyboard.
 * Shows live feedback when hovering or pressing a 3D keycap, plus keyboard-accessible chips.
 */
export default function TechStack({ activeKey, onSelectKey }) {
  return (
    <section
      id="tech-stack"
      className="relative z-20 min-h-screen flex flex-col justify-between py-24 sm:py-28 px-5 sm:px-8 lg:px-12 pointer-events-none"
    >
      {/* Centered Heading Above the 3D Keyboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
          {techStackSection.heading}
        </h2>
        <p className="mt-2 text-xs sm:text-sm font-medium text-slate-400">
          {techStackSection.hint}
        </p>
      </motion.div>

      {/* Center Spacer Leaving Clear Interactive Window for the 3D Keyboard */}
      <div className="h-[290px] sm:h-[360px]" aria-hidden="true" />

      {/* Bottom Interactive Readout + Accessible Key Selector */}
      <div className="mx-auto w-full max-w-4xl pointer-events-auto space-y-5">
        {/* Live Selected/Hovered Key Readout */}
        <div className="glass-panel mx-auto max-w-xl rounded-xl px-5 py-3.5 text-center transition-all">
          {activeKey ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              <span
                style={{
                  backgroundColor: activeKey.color,
                  color: activeKey.textColor,
                }}
                className="inline-flex h-7 min-w-[2.2rem] items-center justify-center rounded-md px-2 font-heading text-xs font-bold"
              >
                {activeKey.mark}
              </span>
              <span className="font-heading text-sm sm:text-base font-bold">
                {activeKey.name}
              </span>
              <span className="hidden sm:inline text-slate-500">·</span>
              <span className="text-xs sm:text-sm text-slate-300">
                {activeKey.detail}
              </span>
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-slate-400">
              Hover or tap any colorful 3D keycap — or select a skill below — to inspect Mohanasundar&apos;s stack across UI/UX, Data Analytics, and Mobile.
            </p>
          )}
        </div>

        {/* Keyboard-Accessible Quick Select Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {keyboardKeys.map((key) => {
            const isSelected = activeKey?.assetId === key.assetId;
            return (
              <button
                key={key.assetId}
                type="button"
                onClick={() => onSelectKey?.(key)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'border-white bg-white text-[#07090F] font-semibold'
                    : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/35 hover:text-white'
                }`}
              >
                {key.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
