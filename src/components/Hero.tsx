import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, Code2 } from 'lucide-react';

const featuredLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/bharadwajareddy07', icon: Github },
  { label: 'Email', href: 'mailto:v.s.bharadwajareddy@gmail.com', icon: Mail },
  { label: 'Resume', href: '/resume.pdf', icon: FileText },
  { label: 'RAG Repo', href: 'https://github.com/bharadwajareddy07/RAG', icon: Code2 },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-24 pb-12 overflow-hidden"
    >
      {/* Radial-masked atmospheric backdrop (like hero-bg.png) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle at 38% 38%, rgba(139,233,253,0.22), rgba(124,92,255,0.26) 42%, rgba(255,150,80,0.16) 68%, transparent 78%)',
            filter: 'blur(38px)',
          }}
        />
        <div
          className="absolute w-[240px] h-[240px] sm:w-[390px] sm:h-[390px] rounded-3xl border border-white/[0.06] rotate-12"
          style={{
            background:
              'linear-gradient(135deg, rgba(124,92,255,0.08), rgba(139,233,253,0.03) 50%, rgba(255,150,80,0.06))',
            maskImage: 'radial-gradient(ellipse 60% 60% at center, black 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at center, black 30%, transparent 100%)',
          }}
        />
      </div>

      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-5xl mx-auto"
      >
        <h1 className="font-sans font-bold tracking-[0.04em] leading-[1.08] text-[2.8rem] sm:text-6xl md:text-7xl lg:text-[6.2vw] bg-gradient-to-br from-[#e6e6e8] to-[#b5b4b8] bg-clip-text text-transparent">
          Hi! I&apos;m Bharadwaj
        </h1>
        <p className="mt-5 sm:mt-6 font-sans text-xs sm:text-base md:text-lg tracking-[0.26em] text-[#cfcfcf] uppercase">
          Software Developer | RAG &amp; Full-Stack.
        </p>
      </motion.div>

      {/* AS FEATURED IN strip (grayscale -> vibrant hover like NikCodez) */}
      <div className="relative z-10 mt-14 sm:mt-20 flex flex-col items-center gap-4 group">
        <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-white/75 group-hover:text-white transition-colors uppercase">
          As Featured In
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-9 transition-all duration-300 opacity-75 group-hover:opacity-100">
          {featuredLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') || item.href.endsWith('.pdf') ? '_blank' : undefined}
                rel={item.href.startsWith('http') || item.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                className="flex flex-col items-center gap-1.5 text-[#a1a1aa] hover:text-[#8be9fd] hover:scale-110 transition-all duration-200"
                title={item.label}
              >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.7} />
                <span className="font-mono text-[9px] tracking-wider uppercase">{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Mouse Scroll Indicator */}
      <a
        href="#expertise"
        aria-label="Scroll to My Expertise"
        className="relative z-10 mt-12 sm:mt-16 w-10 h-14 rounded-[20px] border-2 border-white/55 flex justify-center pt-2 hover:border-[#8be9fd] transition-colors"
      >
        <span className="scroll-wheel-dot w-1.5 h-2.5 rounded-full bg-white" />
      </a>
    </section>
  );
};
