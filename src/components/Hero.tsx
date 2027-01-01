import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const LinkedInLogo = () => (
  <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11">
    <defs>
      <linearGradient id="li-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3ba6e6" />
        <stop offset="48%" stopColor="#0a78be" />
        <stop offset="100%" stopColor="#065a96" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="8" fill="url(#li-grad)" />
    <path
      fill="#ffffff"
      d="M14.5 19.5h5v16h-5v-16zm2.5-8a3 3 0 110 6 3 3 0 010-6zm6 8h4.8v2.2h.1c.7-1.3 2.4-2.6 4.9-2.6 5.2 0 6.2 3.4 6.2 7.8v8.6h-5v-7.6c0-1.8 0-4.2-2.6-4.2s-3 2-3 4.1v7.7h-5v-16z"
    />
  </svg>
);

const GitHubLogo = () => (
  <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11">
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M24 4C12.95 4 4 12.95 4 24c0 8.84 5.73 16.34 13.68 18.99 1 .18 1.37-.43 1.37-.96 0-.47-.02-1.73-.03-3.4-5.56 1.21-6.74-2.68-6.74-2.68-.91-2.31-2.22-2.93-2.22-2.93-1.82-1.24.14-1.22.14-1.22 2.01.14 3.07 2.06 3.07 2.06 1.79 3.06 4.69 2.18 5.83 1.67.18-1.29.7-2.18 1.27-2.68-4.44-.5-9.11-2.22-9.11-9.88 0-2.18.78-3.97 2.06-5.37-.21-.5-.89-2.54.19-5.29 0 0 1.68-.54 5.5 2.05a19.1 19.1 0 0110.02 0c3.82-2.59 5.5-2.05 5.5-2.05 1.09 2.75.4 4.79.2 5.29 1.28 1.4 2.06 3.19 2.06 5.37 0 7.68-4.68 9.37-9.13 9.86.72.62 1.36 1.84 1.36 3.71 0 2.68-.02 4.84-.02 5.5 0 .53.36 1.15 1.38.96C38.27 40.34 44 32.84 44 24c0-11.05-8.95-20-20-20z"
    />
  </svg>
);

const InstagramLogo = () => (
  <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11">
    <defs>
      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#feda75" />
        <stop offset="28%" stopColor="#fa7e1e" />
        <stop offset="55%" stopColor="#d62976" />
        <stop offset="80%" stopColor="#962fbf" />
        <stop offset="100%" stopColor="#4f5bd5" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="40" height="40" rx="11" fill="none" stroke="url(#ig-grad)" strokeWidth="4" />
    <circle cx="24" cy="24" r="9" fill="none" stroke="url(#ig-grad)" strokeWidth="4" />
    <circle cx="35.5" cy="12.5" r="2.6" fill="url(#ig-grad)" />
  </svg>
);

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-between text-center px-5 sm:px-8 pt-28 pb-9 overflow-hidden bg-[#0b131a]"
    >
      {/* Photorealistic 3D matte cubes + single glowing coral-amber orb render */}
      <img
        src="/hero-cubes-v3.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[56%_center] sm:object-center opacity-100 brightness-[1.12] contrast-[1.06] saturate-[1.28]"
      />

      {/* Asymmetric red-coral glow concentrated on the right side of the orb */}
      <div
        aria-hidden="true"
        className="orb-halo-boost pointer-events-none hidden sm:block absolute left-[65.5%] top-[19.8%] w-[17vw] h-[17vw] max-w-[240px] max-h-[240px] rounded-full mix-blend-screen"
      />

      {/* Subtle top & bottom dark vignette so navbar and next section blend seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09131b]/50 via-transparent to-[#0d0d0d]"
      />

      {/* Top spacer for vertical centering */}
      <div className="h-4 sm:h-10 relative z-10" />

      {/* Center Hero Title matching single-line TAMAL SEN layout */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 max-w-[96vw] mx-auto px-2"
      >
        <h1 className="no-highlight font-sans font-bold uppercase text-white tracking-[0.04em] sm:tracking-[0.06em] leading-[1.06] sm:leading-none text-[clamp(2.15rem,8.4vw,7.6rem)] sm:whitespace-nowrap drop-shadow-[0_6px_30px_rgba(0,0,0,0.5)]">
          SAI BHARADWAJ
        </h1>

        <p className="mt-3.5 sm:mt-5 font-mono text-[10px] sm:text-sm md:text-[17px] tracking-[0.14em] sm:tracking-[0.26em] text-white/95 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] max-w-[330px] sm:max-w-none mx-auto leading-relaxed">
          Software Developer, RAG &amp; Full-Stack Engineer.
        </p>
      </motion.div>

      {/* Bottom Social Icons (grayscale by default -> full natural color glow on hover) + Snake Scroll Pill */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-6 sm:gap-8 mt-12"
      >
        <div className="flex items-center justify-center gap-12 sm:gap-20">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grayscale brightness-75 opacity-70 hover:grayscale-0 hover:brightness-110 hover:opacity-100 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(10,120,190,0.85)] transition-all duration-300"
          >
            <LinkedInLogo />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/bharadwajareddy07"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#9ca3af] opacity-70 hover:text-white hover:opacity-100 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.65)] transition-all duration-300"
          >
            <GitHubLogo />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grayscale brightness-75 opacity-70 hover:grayscale-0 hover:brightness-110 hover:opacity-100 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(214,41,118,0.85)] transition-all duration-300"
          >
            <InstagramLogo />
          </a>
        </div>

        {/* Pill scroll indicator blinking white & violet with snake-like arrow */}
        <a
          href="#expertise"
          aria-label="Scroll to Expertise"
          className="scroll-pill-blink mt-1 w-10 h-16 rounded-full border-2 flex items-center justify-center overflow-hidden transition-transform hover:scale-105"
        >
          <ArrowDown className="scroll-arrow-snake w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
};
