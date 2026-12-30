import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const metrics = [
  { label: 'B.Tech CSIT CGPA', value: '9.34 / 10' },
  { label: 'RoyalsMarine Roles', value: '4' },
  { label: 'RAG Embeddings', value: '384-dim' },
  { label: 'Video Optimized', value: '−60.8%' },
];

export const Hero: React.FC = () => {
  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#FAF9F6] border-b border-[#E7E5E4]/80 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-subtle-grid opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[220px] bg-[#EA580C]/[0.06] blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Top Meta Line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E7E5E4]"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#57534E]">
            <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
            <span>Available for SWE, RAG &amp; Full-Stack Internships</span>
          </div>
          <div className="text-xs font-mono text-[#78716C]">
            Andhra Pradesh, India &bull; SRKR Engineering College
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 space-y-6"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[1.02] text-[#18181B]">
              Vanukuri Sai
              <br />
              Bharadwaja Reddy<span className="text-[#EA580C]">.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#57534E] max-w-2xl leading-relaxed font-normal">
              Software Developer at{' '}
              <span className="text-[#18181B] font-medium">RoyalsMarine</span> &amp; B.Tech CSIT undergraduate (<span className="text-[#18181B] font-medium">9.34/10</span>) building full-stack web applications and end-to-end Retrieval-Augmented Generation systems.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, 'projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18181B] hover:bg-[#292524] text-[#FAF9F6] text-sm font-semibold transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7E5E4] hover:border-[#A8A29E] text-[#18181B] text-sm font-medium transition-colors"
              >
                <span>Get in Touch</span>
              </a>

              <div className="flex items-center gap-1 ml-1">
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

          {/* Right Compact Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <div className="bento-card p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#EA580C]">
                  Featured Build
                </span>
                <a
                  href="https://github.com/bharadwajareddy07/RAG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-1"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#18181B]">
                  RAG PDF Analyzer
                </h2>
                <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                  End-to-end document intelligence pipeline transforming uploaded PDFs into queryable knowledge via Qdrant cosine similarity.
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#E7E5E4] text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-[#78716C]">Chunk / Overlap</span>
                  <span className="text-[#18181B]">500 / 200 tokens</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#78716C]">Embeddings</span>
                  <span className="text-[#C2410C]">384-dimensional</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#78716C]">Stack</span>
                  <span className="text-[#18181B]">FastAPI · Qdrant · Groq</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-14 pt-8 border-t border-[#E7E5E4] grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {metrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B]">
                {m.value}
              </div>
              <div className="text-xs font-mono text-[#78716C] mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
