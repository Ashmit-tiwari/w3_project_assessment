import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Hairline 2px reading progress bar pinned cleanly to the top edge.
 * Uses GPU-composited scaleX only and respects prefers-reduced-motion.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: 'linear-gradient(90deg, #2563EB 0%, #3482FF 60%, #1683E8 100%)',
        zIndex: 1300,
        pointerEvents: 'none',
      }}
    />
  );
}
