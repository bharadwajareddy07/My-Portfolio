import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

type CursorStyle = 'comet' | 'brackets' | 'orbit' | 'ripple';
type CursorMode = 'default' | 'interactive' | 'text';

const STYLES: { id: CursorStyle; label: string }[] = [
  { id: 'comet', label: 'Comet' },
  { id: 'brackets', label: 'Brackets' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'ripple', label: 'Ripple' },
];

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

export const MagneticCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [style, setStyle] = useState<CursorStyle>('comet');
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const rippleId = useRef(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fast head + stepped comet trail springs
  const headX = useSpring(mouseX, { stiffness: 900, damping: 46, mass: 0.18 });
  const headY = useSpring(mouseY, { stiffness: 900, damping: 46, mass: 0.18 });

  const t1X = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const t1Y = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  const t2X = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const t2Y = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  const t3X = useSpring(mouseX, { stiffness: 170, damping: 26, mass: 0.65 });
  const t3Y = useSpring(mouseY, { stiffness: 170, damping: 26, mass: 0.65 });

  const t4X = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.8 });
  const t4Y = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.8 });

  const trailNodes = [
    { x: t1X, y: t1Y, size: 12, color: '#8be9fd', opacity: 0.65 },
    { x: t2X, y: t2Y, size: 10, color: '#7c5cff', opacity: 0.5 },
    { x: t3X, y: t3Y, size: 8, color: '#a855f7', opacity: 0.38 },
    { x: t4X, y: t4Y, size: 6, color: '#ff9650', opacity: 0.28 },
  ];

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
          targetX = e.clientX + (rect.left + rect.width / 2 - e.clientX) * 0.16;
          targetY = e.clientY + (rect.top + rect.height / 2 - e.clientY) * 0.16;
        }
      } else if (target?.closest(textSelector) && !target.closest('.no-highlight') && target.textContent?.trim()) {
        setMode('text');
      } else {
        setMode('default');
      }

      mouseX.set(targetX);
      mouseY.set(targetY);
    };

    const onDown = (e: MouseEvent) => {
      setClicking(true);
      const id = ++rippleId.current;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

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
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
        {/* 1. COMET — Multi-node cyan -> violet -> coral ribbon trail */}
        {style === 'comet' && (
          <>
            {trailNodes.map((n, i) => (
              <motion.div
                key={i}
                style={{
                  x: n.x,
                  y: n.y,
                  translateX: '-50%',
                  translateY: '-50%',
                  width: mode === 'interactive' ? n.size + 4 : n.size,
                  height: mode === 'interactive' ? n.size + 4 : n.size,
                  backgroundColor: n.color,
                  boxShadow: `0 0 12px ${n.color}`,
                }}
                animate={{ opacity: visible ? n.opacity : 0 }}
                className="fixed top-0 left-0 rounded-full"
              />
            ))}
            <motion.div
              style={{ x: headX, y: headY, translateX: '-50%', translateY: '-50%' }}
              animate={{
                width: mode === 'interactive' ? 16 : clicking ? 8 : 11,
                height: mode === 'interactive' ? 16 : clicking ? 8 : 11,
                opacity: visible ? 1 : 0,
              }}
              className="fixed top-0 left-0 rounded-full bg-white shadow-[0_0_16px_rgba(139,233,253,0.95)]"
            />
          </>
        )}

        {/* 2. BRACKETS — Developer [ ] magnetic code brackets */}
        {style === 'brackets' && (
          <motion.div
            style={{ x: headX, y: headY, translateX: '-50%', translateY: '-50%' }}
            animate={{ opacity: visible ? 1 : 0, scale: clicking ? 0.85 : 1 }}
            transition={{ duration: 0.1 }}
            className="fixed top-0 left-0 flex items-center font-mono font-bold text-lg"
          >
            <motion.span
              animate={{
                x: mode === 'interactive' ? -10 : mode === 'text' ? -6 : -3,
                color: mode === 'interactive' ? '#8be9fd' : mode === 'text' ? '#c084fc' : '#ffffff',
              }}
              transition={{ duration: 0.15 }}
            >
              [
            </motion.span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8be9fd] mx-0.5 shadow-[0_0_8px_#8be9fd]" />
            <motion.span
              animate={{
                x: mode === 'interactive' ? 10 : mode === 'text' ? 6 : 3,
                color: mode === 'interactive' ? '#8be9fd' : mode === 'text' ? '#c084fc' : '#ffffff',
              }}
              transition={{ duration: 0.15 }}
            >
              ]
            </motion.span>
          </motion.div>
        )}

        {/* 3. ORBIT — Core dot with a rotating satellite electron */}
        {style === 'orbit' && (
          <motion.div
            style={{ x: t1X, y: t1Y, translateX: '-50%', translateY: '-50%' }}
            animate={{ opacity: visible ? 1 : 0, scale: clicking ? 0.8 : mode === 'interactive' ? 1.3 : 1 }}
            transition={{ duration: 0.15 }}
            className="fixed top-0 left-0 flex items-center justify-center"
          >
            <div className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                className="relative w-full h-full"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
              </motion.div>
            </div>
            <span className="absolute w-2 h-2 rounded-full bg-[#8be9fd] shadow-[0_0_10px_#8be9fd]" />
          </motion.div>
        )}

        {/* 4. RIPPLE — Crisp dot + shockwave ring bursts on click */}
        {style === 'ripple' && (
          <>
            <motion.div
              style={{ x: headX, y: headY, translateX: '-50%', translateY: '-50%' }}
              animate={{
                width: mode === 'interactive' ? 28 : 10,
                height: mode === 'interactive' ? 28 : 10,
                backgroundColor: mode === 'interactive' ? 'rgba(124,92,255,0.28)' : '#8be9fd',
                borderWidth: mode === 'interactive' ? 2 : 0,
                opacity: visible ? 1 : 0,
              }}
              className="fixed top-0 left-0 rounded-full border-[#8be9fd] shadow-[0_0_14px_rgba(139,233,253,0.75)]"
            />
            <AnimatePresence>
              {ripples.map((r) => (
                <motion.div
                  key={r.id}
                  initial={{ width: 8, height: 8, opacity: 0.9 }}
                  animate={{ width: 90, height: 90, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  style={{
                    left: r.x,
                    top: r.y,
                    translateX: '-50%',
                    translateY: '-50%',
                  }}
                  className="fixed rounded-full border-2 border-[#8be9fd]"
                />
              ))}
            </AnimatePresence>
          </>
        )}
      </div>

      {/* Collapsible Live Cursor Style Switcher (Desktop Only) */}
      <div className="fixed bottom-5 left-5 z-40 hidden md:flex items-center gap-1 p-1 rounded-full bg-[#0d0d0d]/85 backdrop-blur-md border border-white/15 shadow-lg">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          className={`font-mono text-[10px] px-3 py-1.5 rounded-full uppercase tracking-wider transition-colors cursor-pointer ${
            menuOpen ? 'bg-white/10 text-[#8be9fd]' : 'text-[#e4e4e7] hover:text-[#8be9fd]'
          }`}
        >
          Cursor
        </button>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex items-center gap-1 overflow-hidden"
            >
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStyle(s.id);
                    setMenuOpen(false);
                  }}
                  className={`px-2.5 py-1 rounded-full font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer ${
                    style === s.id
                      ? 'bg-[#7c5cff] text-white'
                      : 'text-[#cfcfcf] hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
