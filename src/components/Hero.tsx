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

      {/* Subtle top & bottom dark vignette so navbar and next section blend seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09131b]/55 via-transparent to-[#0d0d0d]"
      />

      {/* Top spacer for vertical centering */}
      <div className="h-4 sm:h-10 relative z-10" />

      {/* Center Hero Title matching TAMAL SEN */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 max-w-6xl mx-auto px-2"
      >
        <h1 className="font-sans font-bold uppercase text-white tracking-[0.06em] leading-none text-[clamp(3rem,10.5vw,8.75rem)] drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)]">
          SAI BHARADWAJ
        </h1>

        <p className="mt-4 sm:mt-5 font-mono text-[11px] sm:text-sm md:text-[17px] tracking-[0.26em] text-white/95 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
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

        {/* Exact pill scroll indicator with purple downward arrow */}
        <a
          href="#expertise"
          aria-label="Scroll to Expertise"
          className="mt-1 w-9 h-14 rounded-full border border-white/80 flex items-end justify-center pb-3 hover:border-[#66d9ed] transition-colors group"
        >
          <ArrowDown className="w-4 h-4 text-[#a855f7] animate-bounce group-hover:text-[#66d9ed]" />
        </a>
      </motion.div>
    </section>
  );
};
