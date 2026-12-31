import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'interactive' | 'text';

/**
 * Custom magnetic cursor that highlights interactive controls, elements, and text on hover.
 * Disabled automatically on touch devices via (pointer: fine).
 */
export const MagneticCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 750, damping: 42, mass: 0.22 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 42, mass: 0.22 });

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 25, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 25, mass: 0.5 });

  const glowX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.8 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const interactiveSelector = 'a, button, [role="button"], input, textarea, select, .cursor-pointer';
    const textSelector = 'h1, h2, h3, h4, h5, h6, p, li, span, sup, code';

    const onMove = (e: MouseEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(interactiveSelector) as HTMLElement | null;

      if (interactive) {
        setMode('interactive');
        const rect = interactive.getBoundingClientRect();
        if (rect.width < 220 && rect.height < 80) {
          targetX = e.clientX + (rect.left + rect.width / 2 - e.clientX) * 0.2;
          targetY = e.clientY + (rect.top + rect.height / 2 - e.clientY) * 0.2;
        }
      } else if (target?.closest(textSelector) && !target.closest('.no-highlight') && target.textContent?.trim()) {
        setMode('text');
      } else {
        setMode('default');
      }

      mouseX.set(targetX);
      mouseY.set(targetY);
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

  const ringSize = mode === 'interactive' ? 50 : mode === 'text' ? 42 : 28;
  const ringBorder =
    mode === 'interactive'
      ? 'rgba(139, 233, 253, 0.95)'
      : mode === 'text'
        ? 'rgba(168, 85, 247, 0.85)'
        : 'rgba(102, 217, 237, 0.45)';
  const ringBg =
    mode === 'interactive'
      ? 'rgba(124, 92, 255, 0.16)'
      : mode === 'text'
        ? 'rgba(139, 233, 253, 0.12)'
        : 'transparent';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Ambient spotlight glow illuminating elements & text under cursor */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            mode === 'text'
              ? 'radial-gradient(circle, rgba(168,85,247,0.22) 0%, rgba(139,233,253,0.08) 45%, transparent 72%)'
              : 'radial-gradient(circle, rgba(139,233,253,0.16) 0%, rgba(124,92,255,0.08) 45%, transparent 72%)',
        }}
        animate={{
          width: mode === 'default' ? 180 : 240,
          height: mode === 'default' ? 180 : 240,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 rounded-full"
      />

      {/* Trailing highlight ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: clicking ? 0.84 : 1,
          opacity: visible ? 1 : 0,
          borderColor: ringBorder,
          backgroundColor: ringBg,
          boxShadow:
            mode === 'interactive'
              ? '0 0 18px rgba(139, 233, 253, 0.45)'
              : mode === 'text'
                ? '0 0 16px rgba(168, 85, 247, 0.4)'
                : 'none',
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border"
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
          width: mode === 'default' ? 7 : 5,
          height: mode === 'default' ? 7 : 5,
          scale: clicking ? 0.65 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: mode === 'text' ? '#c084fc' : mode === 'interactive' ? '#7c5cff' : '#8be9fd',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 rounded-full shadow-[0_0_12px_rgba(139,233,253,0.75)]"
      />
    </div>
  );
};
