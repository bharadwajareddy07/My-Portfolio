import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin } from 'lucide-react';

const featuredItems = [
  { label: 'GitHub', href: 'https://github.com/bharadwajareddy07', style: 'font-mono font-bold tracking-tight' },
  { label: 'RoyalsMarine', href: '#experience', style: 'font-sans font-extrabold tracking-tight text-sm sm:text-base' },
  { label: 'scaler.', href: '#experience', style: 'font-sans font-medium tracking-tight text-base sm:text-lg' },
  { label: 'LetsUpgrade', href: '#experience', style: 'font-sans font-bold tracking-tight text-sm sm:text-base' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/', style: 'font-mono font-semibold tracking-tight' },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-between text-center px-5 sm:px-8 pt-28 pb-9 overflow-hidden bg-[#0b131a]"
    >
      {/* Bespoke 3D Matte Cubes + Glowing Amber Orb Background */}
      <img
        src="/hero-cubes.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-95"
      />

      {/* Warm light spill falling from the glowing orb onto the 3 cube faces */}
      <div
        aria-hidden="true"
        className="hero-light-center pointer-events-none hidden sm:block absolute left-[52%] top-[47%] w-[28vw] h-[24vw] max-w-[420px] max-h-[360px] rounded-full mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="hero-light-left pointer-events-none hidden sm:block absolute left-[35.5%] top-[33%] w-[15vw] h-[16vw] max-w-[230px] max-h-[240px] rounded-full mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="hero-light-bottom pointer-events-none hidden sm:block absolute left-[61%] top-[71%] w-[18vw] h-[14vw] max-w-[260px] max-h-[200px] rounded-full mix-blend-screen"
      />

      {/* Animated pulsing red-peach glowing orb aligned directly over the cube sphere */}
      <div
        aria-hidden="true"
        className="hero-orb-glow pointer-events-none hidden sm:block absolute left-[59.5%] top-[33.2%] w-[3.4vw] h-[3.4vw] min-w-[34px] min-h-[34px] max-w-[58px] max-h-[58px] rounded-full mix-blend-screen"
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
        <h1 className="no-highlight font-sans font-bold uppercase text-white tracking-[0.06em] leading-none text-[clamp(2.25rem,8.4vw,7.6rem)] sm:whitespace-nowrap drop-shadow-[0_6px_30px_rgba(0,0,0,0.5)]">
          SAI BHARADWAJ
        </h1>

        <p className="mt-4 sm:mt-5 font-mono text-[11px] sm:text-sm md:text-[17px] tracking-[0.26em] text-white/95 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
          Software Developer, RAG &amp; Full-Stack Engineer.
        </p>
      </motion.div>

      {/* Bottom Featured Bar + Pill Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-5 sm:gap-6 mt-12"
      >
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.26em] text-white/40 uppercase">
          Experience &amp; Featured
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-12 gap-y-3 text-white/45">
          {featuredItems.map((item) => {
            const isExternal = item.href.startsWith('http');
            return (
              <a
                key={item.label}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className={`inline-flex items-center gap-1.5 hover:text-white transition-colors ${item.style}`}
              >
                {item.label === 'GitHub' && <Github className="w-4 h-4" />}
                {item.label === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                <span>{item.label}</span>
              </a>
            );
          })}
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
