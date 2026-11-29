import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Subtle desktop-only interactive custom cursor that responds to links/buttons.
 * Hidden automatically on touch devices or when reduced motion is enabled.
 */
export default function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isFinePointer] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });
  const [variant, setVariant] = useState('default'); // 'default' | 'pointer' | 'project'
  const [visible, setVisible] = useState(false);

  const enabled = isFinePointer && !prefersReducedMotion;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.4 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target?.closest('[data-cursor="project"]')) {
        setVariant('project');
      } else if (target?.closest('a, button, input, textarea, [role="button"]')) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  const size = variant === 'project' ? 68 : variant === 'pointer' ? 38 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor: variant === 'default' ? '#FF5A36' : '#FFFFFF',
        opacity: variant === 'project' ? 0.95 : 0.85,
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {variant === 'project' && (
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]">
          View
        </span>
      )}
    </motion.div>
  );
}
