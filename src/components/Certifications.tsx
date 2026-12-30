import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;achievements &amp; certifications /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Achievements &amp; Certifications
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-xl">
            Verified credentials strengthening my foundation in LLMs, RAG, Python, and React.
          </p>
          <div className="w-12 h-1 bg-[#2F6BFF] rounded-full mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-[#0D1321] border border-[#1E293B] hover:border-[#2F6BFF]/45 p-6 flex flex-col justify-between transition-colors shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#131B2E] border border-[#1E293B] flex items-center justify-center text-[#00D4FF]">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" />
                    {cert.badge}
                  </span>
                </div>

                <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                  {cert.issuer}
                </span>
                <h3 className="text-lg font-bold text-[#F8FAFC] mt-1 mb-2.5">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-5">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1E293B]/70 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skillsLearned.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-[#070B14] border border-[#1E293B] text-[10px] font-mono text-[#94A3B8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#64748B]">
                  <Sparkles className="w-3 h-3 text-[#00D4FF]" />
                  <span>{cert.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
