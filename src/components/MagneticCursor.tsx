import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Smooth custom magnetic cursor inspired by tamalsen.dev.
 * Automatically disabled on touch devices via (pointer: fine).
 */
export const MagneticCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 42, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 42, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 26, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 26, mass: 0.55 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const interactiveSelector = 'a, button, [role="button"], input, textarea, select, .cursor-pointer';

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(interactiveSelector) as HTMLElement | null;
      if (interactive) {
        setHovering(true);
        // Subtle magnetic pull toward the center of smaller interactive elements
        const rect = interactive.getBoundingClientRect();
        if (rect.width < 220 && rect.height < 80) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const pullX = e.clientX + (cx - e.clientX) * 0.22;
          const pullY = e.clientY + (cy - e.clientY) * 0.22;
          mouseX.set(pullX);
          mouseY.set(pullY);
        }
      } else {
        setHovering(false);
      }
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing magnetic ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 46 : 30,
          height: hovering ? 46 : 30,
          scale: clicking ? 0.85 : 1,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? 'rgba(139, 233, 253, 0.9)' : 'rgba(102, 217, 237, 0.45)',
          backgroundColor: hovering ? 'rgba(124, 92, 255, 0.12)' : 'transparent',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border border-[#66d9ed]/50"
      />

      {/* Crisp inner dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 6 : 7,
          height: hovering ? 6 : 7,
          scale: clicking ? 0.7 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering ? '#7c5cff' : '#8be9fd',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 rounded-full shadow-[0_0_12px_rgba(139,233,253,0.7)]"
      />
    </div>
  );
};
