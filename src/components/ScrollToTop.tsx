import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-40 w-10 h-10 sm:w-12 sm:h-12 bg-white hover:bg-[#f8f7ff] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] border border-[#e9e5ff] transition-all hover:-translate-y-1 cursor-pointer group overflow-hidden"
        >
          {/* Sleek custom gradient upward double-chevron arrow */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            <defs>
              <linearGradient id="top-arrow-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6d28d9" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <path
              d="M6 12.5L12 6.5L18 12.5"
              stroke="url(#top-arrow-grad)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 17.5L12 14L15.5 17.5"
              stroke="url(#top-arrow-grad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
