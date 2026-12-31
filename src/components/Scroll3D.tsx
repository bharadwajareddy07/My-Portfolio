import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface Scroll3DSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps a section in a GPU-accelerated 3D scroll-linked perspective container.
 * Gently tilts into view as it enters the viewport and settles flat at center.
 */
export const Scroll3DSection: React.FC<Scroll3DSectionProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const rotateX = useTransform(smooth, [0, 0.28, 0.72, 1], [10, 0, 0, -6]);
  const scale = useTransform(smooth, [0, 0.25, 0.75, 1], [0.96, 1, 1, 0.985]);
  const y = useTransform(smooth, [0, 0.25, 0.75, 1], [24, 0, 0, -14]);
  const opacity = useTransform(smooth, [0, 0.16, 0.88, 1], [0.55, 1, 1, 0.85]);

  return (
    <div ref={ref} className={`perspective-stage overflow-x-clip ${className}`}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformOrigin: '50% 45%',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Thin scroll progress indicator pinned cleanly beneath the top edge of the viewport.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#8be9fd] via-[#7c5cff] to-[#ff9650] z-50 pointer-events-none"
    />
  );
};
