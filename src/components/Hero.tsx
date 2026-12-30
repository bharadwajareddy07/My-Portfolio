import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const metrics = [
  { label: 'CSIT CGPA', value: '9.34/10' },
  { label: 'Platform Roles', value: '4' },
  { label: 'RAG Vectors', value: '384-dim' },
  { label: 'Video Saved', value: '−60.8%' },
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 24 });
  const titleY = useTransform(smooth, [0, 1], [0, -32]);
  const titleRotateX = useTransform(smooth, [0, 1], [0, 8]);
  const cardY = useTransform(smooth, [0, 1], [0, -48]);
  const cardRotateX = useTransform(smooth, [0, 1], [0, 12]);
  const cardRotateY = useTransform(smooth, [0, 1], [0, -6]);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative pt-20 pb-8 sm:pt-28 sm:pb-12 bg-[#FAF9F6] border-b border-[#E7E5E4] overflow-hidden perspective-stage"
    >
      <div className="absolute inset-0 bg-subtle-grid opacity-55 pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Top Meta Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-7 sm:pb-7 sm:mb-10 border-b border-[#E7E5E4]"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#57534E]">
            <span className="w-2 h-2 rounded-full bg-[#EA580C] shrink-0" />
            <span>Open to SWE, RAG &amp; Full-Stack Internships</span>
          </div>
          <div className="text-[11px] sm:text-xs font-mono text-[#78716C]">
            Andhra Pradesh, India &bull; SRKR Engineering College
          </div>
        </motion.div>

        {/* Main Asymmetric 3D Scroll Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ y: titleY, rotateX: titleRotateX, transformPerspective: 1000, transformOrigin: '50% 0%' }}
            className="lg:col-span-8 space-y-4 sm:space-y-6"
          >
            <h1 className="font-display text-[2.45rem] leading-[1.04] sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-[#18181B]">
              Vanukuri Sai
              <br />
              Bharadwaja Reddy<span className="text-[#EA580C]">.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#57534E] max-w-2xl leading-relaxed">
              Software Developer at{' '}
              <span className="text-[#18181B] font-medium">RoyalsMarine</span> &amp; B.Tech CSIT undergraduate (<span className="text-[#18181B] font-medium">9.34/10</span>) building full-stack web apps and end-to-end RAG pipelines.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, 'projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#18181B] hover:bg-[#292524] text-[#FAF9F6] text-sm font-semibold transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full border border-[#E7E5E4] hover:border-[#A8A29E] bg-[#FFFFFF] text-[#18181B] text-sm font-medium transition-colors"
              >
                <span>Get in Touch</span>
              </a>

              <div className="flex items-center justify-center sm:justify-start gap-1 w-full sm:w-auto pt-1 sm:pt-0">
                <a
                  href="https://github.com/bharadwajareddy07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full text-[#57534E] hover:text-[#18181B] hover:bg-[#F4F2EE] transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full text-[#57534E] hover:text-[#18181B] hover:bg-[#F4F2EE] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:v.s.bharadwajareddy@gmail.com"
                  className="p-2.5 rounded-full text-[#57534E] hover:text-[#18181B] hover:bg-[#F4F2EE] transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* 3D Parallax Featured Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={{
              y: cardY,
              rotateX: cardRotateX,
              rotateY: cardRotateY,
              transformPerspective: 1000,
              willChange: 'transform',
            }}
            className="lg:col-span-4"
          >
            <div className="bento-card p-5 sm:p-6 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#EA580C]">
                  Featured Build
                </span>
                <a
                  href="https://github.com/bharadwajareddy07/RAG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-0.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#18181B]">
                  RAG PDF Analyzer
                </h2>
                <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                  End-to-end PDF intelligence pipeline with Qdrant cosine similarity search.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#E7E5E4] text-xs font-mono">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#78716C]">Chunk / Overlap</span>
                  <span className="text-[#18181B]">500 / 200 tok</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#78716C]">Embeddings</span>
                  <span className="text-[#C2410C]">384-dim</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#78716C]">Stack</span>
                  <span className="text-[#18181B] truncate">FastAPI · Qdrant · Groq</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-7 pt-5 sm:mt-10 sm:pt-6 border-t border-[#E7E5E4] grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6"
        >
          {metrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#18181B]">
                {m.value}
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-[#78716C] mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
