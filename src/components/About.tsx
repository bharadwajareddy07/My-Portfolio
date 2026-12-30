import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Bot, Layers, Sparkles, MapPin, Briefcase, Database } from 'lucide-react';

const highlights = [
  {
    label: 'Academic Standing',
    value: '9.34 / 10',
    subtext: 'B.Tech CSIT CGPA',
    icon: GraduationCap,
    accent: '#00D4FF',
  },
  {
    label: 'Current Role',
    value: 'RoyalsMarine',
    subtext: 'Software Developer',
    icon: Briefcase,
    accent: '#2F6BFF',
  },
  {
    label: 'AI Focus',
    value: 'RAG & LLMs',
    subtext: 'LlamaIndex & Qdrant',
    icon: Bot,
    accent: '#38BDF8',
  },
  {
    label: 'Target Roles',
    value: 'Internships',
    subtext: 'SWE, RAG & Full-Stack',
    icon: Sparkles,
    accent: '#00D4FF',
  },
];

const domains = [
  { name: 'Software Engineering', icon: Code2 },
  { name: 'Full-Stack Web Apps', icon: Layers },
  { name: 'RAG & LLM Workflows', icon: Bot },
  { name: 'APIs & FastAPI', icon: Database },
  { name: 'SQL & Data Automation', icon: Sparkles },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#070B14]">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#2F6BFF]/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#00D4FF]/6 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;professional summary /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC]">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#00D4FF] to-[#2F6BFF] rounded-full mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#2F6BFF]/25 via-[#00D4FF]/15 to-[#2F6BFF]/25 blur-2xl opacity-70 pointer-events-none" />
              <div className="relative rounded-3xl bg-[#0D1321]/95 border border-[#1E293B] hover:border-[#2F6BFF]/50 p-7 shadow-2xl backdrop-blur-xl text-center flex flex-col items-center transition-colors">
                <div className="relative w-52 h-52 sm:w-56 sm:h-56 mb-6">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#2F6BFF] via-[#00D4FF] to-[#2F6BFF] opacity-80 blur-[2px]" />
                  <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#070B14] bg-[#070B14]">
                    <img
                      src="/profile.jpg"
                      alt="Vanukuri Sai Bharadwaja Reddy"
                      className="w-full h-full object-cover scale-[1.06]"
                    />
                  </div>
                  <div className="absolute -bottom-2 right-2 px-3 py-1 bg-[#0D1321] border border-[#00D4FF]/40 rounded-full text-xs font-mono text-[#00D4FF] shadow-xl flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
                    <span>CGPA 9.34</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#F8FAFC] tracking-tight">
                  Vanukuri Sai Bharadwaja Reddy
                </h3>
                <p className="text-xs sm:text-sm text-[#00D4FF] font-mono mt-1">
                  Software Developer &bull; RAG &amp; Full-Stack
                </p>

                <div className="mt-5 pt-4 border-t border-[#1E293B]/90 w-full flex items-center justify-center gap-2 text-xs text-[#94A3B8]">
                  <MapPin className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
                  <span>SRKR Engineering College, Andhra Pradesh, India</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Summary & Domains */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            <div className="space-y-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              <p className="text-[#F8FAFC]">
                I am a B.Tech CSIT undergraduate (<span className="text-[#00D4FF] font-semibold">GPA 9.34/10</span>) focused on software development, with hands-on experience building web applications using Python, JavaScript, React, APIs, and SQL.
              </p>
              <p>
                Currently contributing as a <span className="text-[#F8FAFC] font-medium">Software Developer at RoyalsMarine</span>, digitizing aquaculture operations across 4 user roles and 5 core performance indicators with GPS-based farm visualization.
              </p>
              <p>
                Alongside full-stack work, I build document intelligence systems using end-to-end Retrieval-Augmented Generation pipelines—combining FastAPI, LlamaIndex, Qdrant vector search, Groq, and Inngest. I am interested in <span className="text-[#F8FAFC] font-medium">Software Engineering, RAG, and Full-Stack Development</span> internship opportunities.
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-3">
                Core Areas of Interest
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {domains.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0D1321] border border-[#1E293B] text-xs font-medium text-[#F8FAFC] hover:border-[#00D4FF]/40 hover:bg-[#131B2E] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#00D4FF]" />
                      <span>{item.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {highlights.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#0D1321] border border-[#1E293B] p-5 flex flex-col items-start hover:border-[#2F6BFF]/45 transition-colors shadow-md"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-[#131B2E] border border-[#1E293B]">
                  <Icon className="w-5 h-5" style={{ color: stat.accent }} />
                </div>
                <div className="text-xl font-bold text-[#F8FAFC] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-[#94A3B8] mt-0.5">
                  {stat.label}
                </div>
                <div className="text-[11px] text-[#64748B] font-mono mt-1">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
