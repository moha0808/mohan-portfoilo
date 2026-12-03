import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top scroll progress bar showing reading progress across the single-page portfolio.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#FF5A36] origin-left z-[70]"
      style={{ scaleX }}
    />
  );
}
