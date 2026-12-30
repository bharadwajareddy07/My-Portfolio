import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  ChevronDown,
  Sparkles,
  FileText,
  Database,
  Search,
  MessageSquare,
  Layers,
  Cpu,
  Mail,
  Briefcase
} from 'lucide-react';

const pipelineStages = [
  { id: 1, name: 'PDF Upload', sub: 'Raw docs', icon: FileText },
  { id: 2, name: 'Chunking', sub: '500 tok', icon: Layers },
  { id: 3, name: 'Overlap', sub: '200 tok', icon: Sparkles },
  { id: 4, name: 'Embeddings', sub: '384-dim', icon: Cpu },
  { id: 5, name: 'Qdrant DB', sub: 'Cosine', icon: Database },
  { id: 6, name: 'Groq Answer', sub: 'Grounded', icon: MessageSquare },
];

const ragStack = ['Python', 'FastAPI', 'LlamaIndex', 'Qdrant', 'Groq', 'Inngest'];

const heroMetrics = [
  { value: '9.34/10', label: 'B.Tech CSIT CGPA' },
  { value: '4 Roles', label: 'RoyalsMarine Platform' },
  { value: '384-dim', label: 'Qdrant Vector Search' },
  { value: '60.8%', label: 'Video Asset Reduction' },
];

export const Hero: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % pipelineStages.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#070B14]"
    >
      {/* Background grid & glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-12 left-1/4 w-[620px] h-[340px] bg-[#2F6BFF]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-24 right-1/4 w-[480px] h-[280px] bg-[#00D4FF]/8 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Identity & Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-left space-y-5"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1321]/90 border border-[#1E293B] shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-[#F8FAFC]">
                Open to SWE, RAG &amp; Full-Stack Internships
              </span>
            </div>

            {/* Name */}
            <div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#F8FAFC]">
                Vanukuri Sai{' '}
                <span className="bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#2F6BFF] bg-clip-text text-transparent">
                  Bharadwaja Reddy
                </span>
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm sm:text-base font-mono text-[#94A3B8]">
                <Briefcase className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span className="text-[#F8FAFC] font-medium">Software Developer @ RoyalsMarine</span>
                <span className="text-[#334155]">•</span>
                <span className="text-[#38BDF8]">B.Tech CSIT</span>
              </div>
            </div>

            {/* Summary */}
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              B.Tech CSIT undergraduate (<span className="text-[#F8FAFC] font-medium">GPA 9.34/10</span>) focused on software development. Hands-on experience building web applications and RAG pipelines using Python, JavaScript, React, APIs, and SQL.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2F6BFF] hover:bg-[#2557D6] text-white text-sm font-semibold transition-all shadow-lg shadow-[#2F6BFF]/25 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#resume"
                onClick={(e) => scrollToSection(e, 'resume')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D1321] hover:bg-[#131B2E] text-[#F8FAFC] text-sm font-medium border border-[#1E293B] hover:border-[#2F6BFF]/50 transition-all hover:-translate-y-0.5"
              >
                <span>View Resume</span>
              </a>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href="https://github.com/bharadwajareddy07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0D1321] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#2F6BFF]/50 transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0D1321] border border-[#1E293B] text-[#94A3B8] hover:text-[#00D4FF] hover:border-[#2F6BFF]/50 transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:v.s.bharadwajareddy@gmail.com"
                  className="p-3 rounded-xl bg-[#0D1321] border border-[#1E293B] text-[#94A3B8] hover:text-[#00D4FF] hover:border-[#2F6BFF]/50 transition-colors"
                  aria-label="Email"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl bg-[#0D1321]/80 border border-[#1E293B] px-3.5 py-3 backdrop-blur-sm"
                >
                  <div className="text-lg sm:text-xl font-bold font-mono text-[#F8FAFC]">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-[#94A3B8] leading-tight mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Featured RAG PDF Analyzer Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-[#0D1321]/95 border border-[#1E293B] p-6 sm:p-7 shadow-2xl backdrop-blur-xl group hover:border-[#2F6BFF]/55 transition-colors">
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-tr from-[#2F6BFF]/20 via-transparent to-[#00D4FF]/20 blur-xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative z-10 space-y-5">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#1E293B]/80">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#2F6BFF]/15 border border-[#2F6BFF]/40 text-[10px] font-mono font-semibold text-[#00D4FF] uppercase tracking-wider mb-2">
                      <Sparkles className="w-3 h-3" />
                      Featured RAG Build
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      RAG PDF Analyzer
                    </h2>
                    <p className="text-xs font-mono text-[#38BDF8] mt-0.5">
                      End-to-End Document Intelligence Pipeline
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#131B2E] border border-[#1E293B] flex items-center justify-center text-[#00D4FF] shrink-0">
                    <Search className="w-5 h-5" />
                  </div>
                </div>

                {/* Live Animated 6-Stage Pipeline */}
                <div className="rounded-2xl bg-[#070B14] border border-[#1E293B] p-4">
                  <div className="flex items-center justify-between mb-3 text-[10px] font-mono text-[#64748B]">
                    <span className="flex items-center gap-1.5 text-[#00D4FF]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-ping" />
                      LIVE PIPELINE FLOW
                    </span>
                    <span>Cosine Similarity</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {pipelineStages.map((stage, idx) => {
                      const Icon = stage.icon;
                      const isActive = activeStage === idx;
                      return (
                        <div
                          key={stage.id}
                          className={`p-2.5 rounded-xl border transition-all duration-300 text-center flex flex-col items-center ${
                            isActive
                              ? 'bg-[#131B2E] border-[#2F6BFF] shadow-sm shadow-[#2F6BFF]/30'
                              : 'bg-[#0D1321] border-[#1E293B]/70'
                          }`}
                        >
                          <Icon
                            className="w-4 h-4 mb-1 transition-colors"
                            style={{ color: isActive ? '#00D4FF' : '#94A3B8' }}
                          />
                          <div className={`text-[10px] font-mono font-semibold leading-tight ${isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'}`}>
                            {stage.name}
                          </div>
                          <div className="text-[9px] font-mono text-[#64748B] mt-0.5">
                            {stage.sub}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {ragStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#070B14] border border-[#1E293B] text-[11px] font-mono text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-[#1E293B]/80">
                  <a
                    href="#rag"
                    onClick={(e) => scrollToSection(e, 'rag')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00D4FF] hover:text-[#38BDF8] transition-colors"
                  >
                    <span>Explore architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://github.com/bharadwajareddy07/RAG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131B2E] border border-[#1E293B] hover:border-[#2F6BFF]/50 text-xs font-mono text-[#F8FAFC] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mt-10 flex justify-center w-full z-10"
      >
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          className="flex flex-col items-center gap-1 text-[#64748B] hover:text-[#00D4FF] transition-colors text-xs font-mono"
        >
          <span className="tracking-widest uppercase text-[10px]">Scroll Down</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#00D4FF]/70" />
        </a>
      </motion.div>
    </section>
  );
};
