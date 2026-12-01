import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Nocturnal navy-black space starfield backdrop observed in the reference recording.
 * Respects reduced motion and pauses animation when document is hidden.
 */
export default function StarfieldBackground({ theme = 'dark' }) {
  const canvasRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const starCount = width < 768 ? 75 : 150;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.35,
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.004,
      driftY: Math.random() * 0.08 + 0.02,
    }));

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height);

      const starColor = theme === 'light' ? '15, 23, 42' : '226, 232, 240';
      const maxOpacity = theme === 'light' ? 0.25 : 0.85;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.phase += s.speed;
          s.y -= s.driftY;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }

        const twinkle = prefersReducedMotion
          ? s.alpha
          : s.alpha * (0.65 + 0.35 * Math.sin(s.phase + time * 0.0005));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starColor}, ${Math.min(twinkle, maxOpacity)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion && !document.hidden) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw(0);

    const handleVisibility = () => {
      if (document.hidden && animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !prefersReducedMotion && !animationId) {
        animationId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [prefersReducedMotion, theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle deep space ambient glow */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(circle at 70% 25%, rgba(56, 189, 248, 0.14), transparent 55%), radial-gradient(circle at 20% 80%, rgba(255, 90, 54, 0.08), transparent 50%)'
              : 'radial-gradient(circle at 72% 30%, rgba(30, 58, 138, 0.22), transparent 54%), radial-gradient(circle at 18% 75%, rgba(15, 23, 42, 0.45), transparent 55%)',
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
